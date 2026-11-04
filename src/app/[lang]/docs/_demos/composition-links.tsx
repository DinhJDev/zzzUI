import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/zero/breadcrumb";
import { buttonVariants } from "@/components/zero/button";

export default function CompositionLinks() {
  return (
    <div className="grid justify-items-center gap-6">
      {/* a link drawn as a Button: it stays a link for screen readers */}
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="#board" className={buttonVariants()}>
          Open the job board
        </Link>
        <Link href="#routes" className={buttonVariants({ variant: "ghost" })}>
          Routes
        </Link>
      </div>
      {/* a zzzUI link that takes the router's link through render */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="#districts" />}>
              Districts
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="#rail-yards" />}>
              Rail yards
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Night shift</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
