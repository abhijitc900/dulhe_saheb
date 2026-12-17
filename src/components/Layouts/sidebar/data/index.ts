import * as Icons from "../icons";

interface NavSubItem {
  title: string;
  url: string;
  icon: any;
}

interface NavItem {
  title: string;
  icon: any;
  url: string;
  items: NavSubItem[];
}

interface NavSection {
  label: string;
  items: NavItem[];
}

export const NAV_DATA: NavSection[] = [
  {
    label: "MAIN MENU",
    items: [
      {
        title: "Dashboard",
        icon: Icons.HomeIcon,
        url: "/admin",
        items: [],
      },
      {
        title: "Collections",
        url: "/admin/collections",
        icon: Icons.CategoryIcon,
        items: [
          {
            title: "Categories",
            url: "/admin/collections/categories",
            icon: Icons.CategoryIcon,
          },
          {
            title: "Subcategories",
            url: "/admin/collections/subcategories",
            icon: Icons.CategoryIcon,
          },
        ],
      },

      {
        title: "Colors",
        url: "/admin/colors",
        icon: Icons.ColorIcon,
        items: [],
      },
      {
        title: "Sizes",
        url: "/admin/sizes",
        icon: Icons.SizeIcon,
        items: [],
      },
      {
        title: "Products",
        url: "/admin/products",
        icon: Icons.ProductIcon,
        items: [],
      },
      {
        title: "Product Reviews",
        url: "/admin/reviews",
        icon: Icons.ProductReviews,
        items: [],
      },
      {
        title: "Content",
        url: "/admin/content",
        icon: Icons.ImageIcon,
        items: [
          {
            title: "Banners",
            url: "/admin/content/banners",
            icon: Icons.BannerIcon,
            // items: [

            // ],
          },
          {
            title: "Static Video",
            url: "/admin/content/static-video",
            icon: Icons.DocumentIcon,
            // items: [

            // ],
          },
          {
            title: "CMS",
            url: "/admin/content/cms",
            icon: Icons.DocumentIcon,
            // items: [

            // ],
          },
        ],
      },
      {
        title: "Orders",
        url: "/admin/orders",
        icon: Icons.OrderIcon,
        items: [],
      },
      {
        title: "Customers",
        url: "/admin/customers",
        icon: Icons.User,
        items: [],
      },
      {
        title: "Newsletter",
        url: "/admin/newsletter",
        icon: Icons.NewsletterIcon,
        items: [],
      },
      {
        title: "Email Templates",
        url: "/admin/email-templates",
        icon: Icons.EmailTemplatesIcon,
        items: [],
      },
      {
        title: "Manage Blogs",
        url: "/admin/manage-blogs",
        icon: Icons.ManageBlogsIcon,
        items: [],
      },
      {
        title: "Manage Sliders",
        url: "/admin/manage-sliders",
        icon: Icons.ManageSlidersIcon,
        items: [],
      },
      {
        title: "Stores",
        url: "/admin/stores",
        icon: Icons.ManageSlidersIcon,
        items: [],
      },
      {
        title: "Leads / Inquiries",
        url: "/admin/leads",
        icon: Icons.ManageSlidersIcon,
        items: [],
      },
      {
        title: "Appointments",
        url: "/admin/appointments",
        icon: Icons.ManageSlidersIcon,
        items: [],
      },
      // {
      //   title: "Inquiries",
      //   url: "/admin/inquiries",
      //   icon: Icons.DocumentIcon,
      //   items: [],
      // },
      {
        title: "Contact",
        url: "/admin/contact",
        icon: Icons.ContactIcon,
        items: [],
      },
    ],
  },
];
