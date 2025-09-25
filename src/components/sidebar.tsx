"use client";

import {
  BadgePoundSterlingIcon as ChartNoAxesColumnIncreasingIcon,
  ChevronRight,
  Clock4Icon,
  HelpCircle,
  Home,
  TimerIcon,
  TimerResetIcon,
  Users,
} from "lucide-react";
import type * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { useState } from "react";

const data = {
  user: {
    name: "John Doe",
    email: "john@example.com",
    avatar: "/placeholder.svg?key=dlkff",
  },
  teams: [
    {
      name: "Focus",
      logo: TimerIcon,
      plan: "Custom Focus",
    },
  ],
  navMain: [
    {
      title: "Plan",
      icon: Home,
      isActive: true,
      items: [
        {
          title: "Todo list",
          url: "/todo",
        },
        {
          title: "Kanban board",
          url: "/kanban",
        },
      ],
    },
    {
      title: "Focus",
      icon: Clock4Icon,
      items: [
        {
          title: "Create focus session",
          url: "/focus",
        },
      ],
    },
    {
      title: "Analyze",
      icon: ChartNoAxesColumnIncreasingIcon,
      items: [
        {
          title: "Overview",
          url: "/overview",
        },
        {
          title: "Day",
          url: "/day",
        },
        {
          title: "Week",
          url: "/week",
        },
        {
          title: "Month",
          url: "/month",
        },
      ],
    },
  ],
};

export const AppSidebar = ({
  ...props
}: React.ComponentProps<typeof Sidebar>) => {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    Plan: false,
    Focus: false,
    Analyze: true,
  });

  console.log("openGroups", openGroups);

  const toggleGroup = (title: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-border" {...props}>
      <SidebarHeader className="bg-sidebar border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-1 py-1 pb-3 group-data-[collapsible=icon]:justify-center">
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground group-data-[collapsible=icon]:size-8">
            <TimerResetIcon className="size-4" />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
            <span className="truncate text-xl font-bold">Focus</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="bg-sidebar py-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {data.navMain.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    onClick={() => toggleGroup(item.title)}
                    className="w-full justify-between py-2"
                    isActive={item.isActive}
                    tooltip={item.title}
                  >
                    <div className="flex items-center gap-2">
                      <item.icon className="size-4 shrink-0" />
                      <span className="group-data-[collapsible=icon]:sr-only ">
                        {item.title}
                      </span>
                    </div>
                    {item.items && (
                      <ChevronRight
                        className={`size-4 transition-transform group-data-[collapsible=icon]:hidden ${
                          openGroups[item.title] ? "rotate-90" : ""
                        }`}
                      />
                    )}
                  </SidebarMenuButton>
                  {item.items && openGroups[item.title] && (
                    <SidebarMenuSub className="group-data-[collapsible=icon]:hidden border-0 ml-8">
                      {item.items.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton href={subItem.url}>
                            <span className="text-sidebar-foreground/70 text-sm w-full">
                              {subItem.title}
                            </span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="bg-sidebar border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Team">
              <Users className="size-4 shrink-0" />
              <span className="group-data-[collapsible=icon]:sr-only">
                Team
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Help">
              <HelpCircle className="size-4 shrink-0" />
              <span className="group-data-[collapsible=icon]:sr-only">
                Help
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};
