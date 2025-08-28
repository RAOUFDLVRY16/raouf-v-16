import type { LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData, Link } from "@remix-run/react";
import { Page, Layout, Card, Text, Button, ButtonGroup } from "@shopify/polaris";
import { authenticate } from "../shopify.server";

export async function loader({ request }: LoaderFunctionArgs) {
  const { admin } = await authenticate.admin(request);
  
  const ordersResponse = await admin.rest.resources.Order.all({ limit: 5 });
  
  return json({
    message: "Welcome to ZR Express Integration!",
    recentOrders: ordersResponse.data.length,
  });
}

export default function Index() {
  const { message, recentOrders } = useLoaderData<typeof loader>();

  return (
    <Page title="ZR Express Integration">
      <Layout>
        <Layout.Section>
          <Card>
            <Text variant="headingMd" as="h2">
              {message}
            </Text>
            <Text as="p">
              Manage your Shopify orders and send them directly to ZR Express for delivery.
            </Text>
            <div style={{ marginTop: "1rem" }}>
              <Text as="p">Recent orders: {recentOrders}</Text>
            </div>
          </Card>
        </Layout.Section>
        
        <Layout.Section>
          <Card>
            <Text variant="headingMd" as="h2">Quick Actions</Text>
            <div style={{ marginTop: "1rem" }}>
              <ButtonGroup>
                <Link to="/orders">
                  <Button primary>Manage Orders</Button>
                </Link>
                <Link to="/tracking">
                  <Button>Track Orders</Button>
                </Link>
              </ButtonGroup>
            </div>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}