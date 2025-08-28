import type { LoaderFunctionArgs, ActionFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData, useSubmit, Form } from "@remix-run/react";
import { Page, Layout, Card, DataTable, Button, TextField, Select, Modal, Text, Banner } from "@shopify/polaris";
import { useState, useEffect } from "react";
import { authenticate } from "../shopify.server";
import { ZRExpressService } from "../services/zr-express.server";
import { validateOrder, transformToZRExpressOrder } from "../utils/order-validator";
import type { ShopifyOrder } from "../types/order";

export async function loader({ request }: LoaderFunctionArgs) {
  const { admin } = await authenticate.admin(request);
  
  const url = new URL(request.url);
  const status = url.searchParams.get("status") || "";
  const search = url.searchParams.get("search") || "";
  
  let query = "status:any";
  if (status) query += ` AND fulfillment_status:${status}`;
  if (search) query += ` AND name:${search}*`;
  
  const response = await admin.rest.resources.Order.all({
    status: "any",
    limit: 50,
  });
  
  return json({ orders: response.data });
}

export async function action({ request }: ActionFunctionArgs) {
  await authenticate.admin(request);
  
  const formData = await request.formData();
  const action = formData.get("action");
  const orderId = formData.get("orderId");
  
  if (action === "send_to_zr") {
    const orderData = JSON.parse(formData.get("orderData") as string);
    const zrService = new ZRExpressService();
    const zrOrder = transformToZRExpressOrder(orderData);
    const result = await zrService.createOrder(zrOrder);
    
    return json({ result });
  }
  
  if (action === "get_status") {
    const tracking = formData.get("tracking") as string;
    const zrService = new ZRExpressService();
    const result = await zrService.getOrderStatus(tracking);
    
    return json({ result });
  }
  
  return json({ success: false });
}

export default function Orders() {
  const { orders } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const [selectedOrder, setSelectedOrder] = useState<ShopifyOrder | null>(null);
  const [modalActive, setModalActive] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [actionResult, setActionResult] = useState<any>(null);

  useEffect(() => {
    if (actionResult?.result) {
      if (actionResult.result.success) {
        alert(`Success: ${actionResult.result.tracking_number ? 'Order sent! Tracking: ' + actionResult.result.tracking_number : 'Operation completed'}`);
      } else {
        alert(`Error: ${actionResult.result.error}`);
      }
      setActionResult(null);
    }
  }, [actionResult]);

  const handleSendToZR = (order: ShopifyOrder) => {
    const validation = validateOrder(order);
    if (!validation.isValid) {
      alert(`Order validation failed: ${validation.errors.join(", ")}`);
      return;
    }
    
    const formData = new FormData();
    formData.append("action", "send_to_zr");
    formData.append("orderId", order.id);
    formData.append("orderData", JSON.stringify(order));
    
    submit(formData, { 
      method: "post",
      replace: false,
    });
  };

  const rows = orders.map((order: any) => [
    order.name,
    `${order.customer?.first_name || ""} ${order.customer?.last_name || ""}`,
    order.total_price,
    order.financial_status,
    order.fulfillment_status || "unfulfilled",
    <Button key={order.id} onClick={() => {
      setSelectedOrder(order);
      setModalActive(true);
    }}>
      View Details
    </Button>,
    <Button key={`send-${order.id}`} primary onClick={() => handleSendToZR(order)}>
      Send to ZR
    </Button>
  ]);

  return (
    <Page title="Orders Management">
      <Layout>
        <Layout.Section>
          <Card>
            <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
              <TextField
                label="Search orders"
                value={searchValue}
                onChange={setSearchValue}
                autoComplete="off"
              />
              <Select
                label="Filter by status"
                options={[
                  { label: "All", value: "" },
                  { label: "Fulfilled", value: "fulfilled" },
                  { label: "Unfulfilled", value: "unfulfilled" },
                ]}
                value={statusFilter}
                onChange={setStatusFilter}
              />
              <Form method="get">
                <input type="hidden" name="status" value={statusFilter} />
                <input type="hidden" name="search" value={searchValue} />
                <Button submit>Filter</Button>
              </Form>
            </div>
            
            <DataTable
              columnContentTypes={["text", "text", "text", "text", "text", "text", "text"]}
              headings={["Order", "Customer", "Total", "Payment", "Fulfillment", "Actions", "ZR Express"]}
              rows={rows}
            />
          </Card>
        </Layout.Section>
      </Layout>

      <Modal
        open={modalActive}
        onClose={() => setModalActive(false)}
        title="Order Details"
        primaryAction={{
          content: "Send to ZR Express",
          onAction: () => {
            if (selectedOrder) handleSendToZR(selectedOrder);
            setModalActive(false);
          },
        }}
        secondaryActions={[{
          content: "Close",
          onAction: () => setModalActive(false),
        }]}
      >
        <Modal.Section>
          {selectedOrder && (
            <div>
              <Text variant="headingMd" as="h3">Order {selectedOrder.name}</Text>
              <p><strong>Customer:</strong> {selectedOrder.customer?.first_name} {selectedOrder.customer?.last_name}</p>
              <p><strong>Email:</strong> {selectedOrder.customer?.email}</p>
              <p><strong>Phone:</strong> {selectedOrder.customer?.phone}</p>
              <p><strong>Address:</strong> {selectedOrder.shipping_address?.address1}, {selectedOrder.shipping_address?.city}</p>
              <p><strong>Total:</strong> {selectedOrder.total_price} {selectedOrder.currency}</p>
              
              <Text variant="headingMd" as="h4">Products:</Text>
              {selectedOrder.line_items?.map((item: any) => (
                <p key={item.id}>{item.title} - Qty: {item.quantity} - Price: {item.price}</p>
              ))}
            </div>
          )}
        </Modal.Section>
      </Modal>
    </Page>
  );
}