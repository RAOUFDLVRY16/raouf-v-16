import type { LoaderFunctionArgs, ActionFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData, useSubmit, useActionData } from "@remix-run/react";
import { Page, Layout, Card, TextField, Button, DataTable, Text } from "@shopify/polaris";
import { useState, useEffect } from "react";
import { authenticate } from "../shopify.server";
import { ZRExpressService } from "../services/zr-express.server";

export async function loader({ request }: LoaderFunctionArgs) {
  await authenticate.admin(request);
  return json({ trackingNumbers: [] });
}

export async function action({ request }: ActionFunctionArgs) {
  await authenticate.admin(request);
  
  const formData = await request.formData();
  const action = formData.get("action");
  const tracking = formData.get("tracking") as string;
  
  const zrService = new ZRExpressService();
  
  if (action === "check_status") {
    const result = await zrService.getOrderStatus(tracking);
    return json({ result, tracking });
  }
  
  if (action === "set_ready") {
    const result = await zrService.setOrderReady(tracking);
    return json({ result, tracking });
  }
  
  return json({ success: false });
}

export default function Tracking() {
  const { trackingNumbers } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const submit = useSubmit();
  const [trackingInput, setTrackingInput] = useState("");
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    if (actionData?.result) {
      if (actionData.result.success) {
        setResults(prev => {
          const newResult = {
            tracking: actionData.tracking,
            status: actionData.result.data?.status || 'Unknown',
            updated_at: new Date().toLocaleString(),
          };
          return [newResult, ...prev.filter(r => r.tracking !== actionData.tracking)];
        });
      } else {
        alert(`Error: ${actionData.result.error}`);
      }
    }
  }, [actionData]);

  const handleCheckStatus = () => {
    if (!trackingInput.trim()) return;
    
    const formData = new FormData();
    formData.append("action", "check_status");
    formData.append("tracking", trackingInput);
    
    submit(formData, { 
      method: "post",
      replace: false,
    });
  };

  const handleSetReady = (tracking: string) => {
    const formData = new FormData();
    formData.append("action", "set_ready");
    formData.append("tracking", tracking);
    
    submit(formData, { method: "post" });
  };

  return (
    <Page title="Order Tracking">
      <Layout>
        <Layout.Section>
          <Card>
            <Text variant="headingMd" as="h2">Check Order Status</Text>
            <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
              <TextField
                label="Tracking Number"
                value={trackingInput}
                onChange={setTrackingInput}
                placeholder="Enter ZR Express tracking number"
                autoComplete="off"
              />
              <Button primary onClick={handleCheckStatus}>
                Check Status
              </Button>
            </div>
          </Card>
        </Layout.Section>

        <Layout.Section>
          <Card>
            <Text variant="headingMd" as="h2">Tracking Results</Text>
            {results.length > 0 && (
              <DataTable
                columnContentTypes={["text", "text", "text", "text"]}
                headings={["Tracking", "Status", "Last Update", "Actions"]}
                rows={results.map(result => [
                  result.tracking,
                  result.status || "Unknown",
                  result.updated_at || "N/A",
                  <Button key={result.tracking} onClick={() => handleSetReady(result.tracking)}>
                    Set Ready
                  </Button>
                ])}
              />
            )}
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}