import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { Home } from "./pages/Home";
import { ProductPage } from "./pages/ProductPage";
import { CartPage } from "./pages/CartPage";
import { CharacterCreator } from "./pages/CharacterCreator";
import { AuthPage } from "./pages/AuthPage"; 
import { CheckoutPage } from "./pages/CheckoutPage";
import { ShopAllPage } from "./pages/ShopAllPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "products/:slug", Component: ProductPage },
      { path: "cart", Component: CartPage },
      { path: "creator", Component: CharacterCreator },
      { path: "/auth", Component: AuthPage },
      { path: "/checkout", Component: CheckoutPage },
      { path: "/shopall", Component: ShopAllPage},
      
       { 
        path: "/shop-all", 
        lazy: async () => {
          const { ShopAllPage } = await import("./pages/ShopAllPage");
          return { Component: ShopAllPage };
        }
      },
      { 
        path: "/woven-suede-collection", 
        lazy: async () => {
          const { WovenSuedeCollection } = await import("./pages/WovenSuedeCollection");
          return { Component: WovenSuedeCollection };
        }
      },

      {
        path: "/all-bags",
        lazy: async () => {
          const { AllBagsPage } = await import("./pages/AllBagsPage");
          return { Component: AllBagsPage };
        }
      },

      {
        path: "/all-accessories",
        lazy: async () => {
          const { AllAccessoriesPage } = await import("./pages/AllAccessoriesPage");
          return { Component: AllAccessoriesPage };
        }
      },

      {
        path: "/support",
        lazy: async () => {
          const { SupportPage } = await import("./pages/SupportPage");
          return { Component: SupportPage };
        }
      },

      // 🌟 MY ORDERS ROUTE MAPPING
      {
        path: "/my-orders",
        lazy: async () => {
          const { MyOrdersPage } = await import("./pages/MyOrdersPage");
          return { Component: MyOrdersPage };
        }
      },

      // 🌟 ORDER TRACKING ROUTE MAPPING
      {
        path: "/order-tracking",
        lazy: async () => {
          const { OrderTrackingPage } = await import("./pages/OrderTrackingPage");
          return { Component: OrderTrackingPage };
        }
      },

      // 🌟 RETURNS & EXCHANGES ROUTE MAPPING
      {
        path: "/returns-exchanges",
        lazy: async () => {
          const { ReturnsExchangesPage } = await import("./pages/ReturnsExchangesPage");
          return { Component: ReturnsExchangesPage };
        }
      }
    ],
  },
]);