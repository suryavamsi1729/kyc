import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import KycPage from "./pages/KycPage"
import "./styles.css"

const queryClient = new QueryClient()

// Root layout
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
    </>
  ),
})

// Redirect index to /kyc
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/kyc" })
  },
})

// KYC Page route
const kycRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/kyc",
  component: KycPage,
})

// Route tree and router
const routeTree = rootRoute.addChildren([indexRoute, kycRoute])

const router = createRouter({
  routeTree,
  context: { queryClient },
})

// Register router types for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}
