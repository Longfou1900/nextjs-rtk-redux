import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import ButtonComponent from "../components/ButtonComponent";
import GetCountConponent from "../components/GetCountConponent";
import StoreProvider from "./StoreProvider";
import CartDashboard from "../components/DashboardComponent";

export default function Home() {
  return (
    <div>
      <ButtonComponent/>
      <GetCountConponent/>
      <StoreProvider>
        <CartDashboard/>
      </StoreProvider>
    </div>
    // <Card className="max-w-sm">
    //   <CardHeader>
    //     <CardTitle>Project Overview</CardTitle>
    //     <CardDescription>
    //       Track progress and recent activity for your Next.js app.
    //     </CardDescription>
    //   </CardHeader>
    //   <CardContent>
    //     Your design system is ready. Start building your next component.
    //   </CardContent>
    // </Card>
  );
}
