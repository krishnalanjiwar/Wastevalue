import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Bell, 
  CheckCircle, 
  DollarSign, 
  Package, 
  Search, 
  ShoppingCart, 
  UserCheck, 
  PartyPopper,
  AlertCircle,
  Clock,
  Trash2
} from "lucide-react";
import { useState } from "react";

type NotificationType = "match" | "sold" | "buyer" | "payment" | "welcome" | "alert" | "reminder";

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "welcome",
    title: "Welcome to WasteValue! 🎉",
    message: "Thank you for joining our sustainable marketplace. Start by listing your first waste material or browse available listings.",
    timestamp: "2 hours ago",
    read: false,
  },
  {
    id: "2",
    type: "match",
    title: "Perfect Match Found!",
    message: "Your Organic Waste listing matches a buyer looking for compost materials. Check the marketplace for details.",
    timestamp: "3 hours ago",
    read: false,
  },
  {
    id: "3",
    type: "buyer",
    title: "New Buyer Interested",
    message: "GreenTech Industries is interested in your Metal Scrap listing. They've sent an inquiry.",
    timestamp: "5 hours ago",
    read: false,
  },
  {
    id: "4",
    type: "payment",
    title: "Payment Received! 💰",
    message: "You've received $1,250.00 for your Electronic Waste sale to RecyclePro Ltd. Funds are now in your account.",
    timestamp: "1 day ago",
    read: true,
  },
  {
    id: "5",
    type: "sold",
    title: "Item Sold Successfully",
    message: "Your Plastic Recyclables (500kg) has been sold to EcoManufacturing Co. Prepare for pickup on Monday.",
    timestamp: "1 day ago",
    read: true,
  },
  {
    id: "6",
    type: "alert",
    title: "Price Drop Alert",
    message: "Metal Scrap prices in your region have dropped by 8%. Consider adjusting your listing price.",
    timestamp: "2 days ago",
    read: true,
  },
  {
    id: "7",
    type: "reminder",
    title: "Pickup Reminder",
    message: "Don't forget! Your scheduled pickup for Chemical Waste is tomorrow at 10:00 AM.",
    timestamp: "2 days ago",
    read: true,
  },
  {
    id: "8",
    type: "match",
    title: "New Match Available",
    message: "A new buyer in your area is looking for Construction Debris. Your listing qualifies!",
    timestamp: "3 days ago",
    read: true,
  },
  {
    id: "9",
    type: "payment",
    title: "Payment Confirmed",
    message: "Payment of $890.00 has been processed for your Textile Waste transaction with FashionRecycle Inc.",
    timestamp: "4 days ago",
    read: true,
  },
  {
    id: "10",
    type: "welcome",
    title: "Profile Complete!",
    message: "Congratulations! Your seller profile is now 100% complete. You're more likely to get matches now.",
    timestamp: "5 days ago",
    read: true,
  },
];

const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case "match":
      return <Search className="w-5 h-5 text-primary" />;
    case "sold":
      return <ShoppingCart className="w-5 h-5 text-chart-1" />;
    case "buyer":
      return <UserCheck className="w-5 h-5 text-chart-2" />;
    case "payment":
      return <DollarSign className="w-5 h-5 text-chart-1" />;
    case "welcome":
      return <PartyPopper className="w-5 h-5 text-chart-4" />;
    case "alert":
      return <AlertCircle className="w-5 h-5 text-destructive" />;
    case "reminder":
      return <Clock className="w-5 h-5 text-chart-3" />;
    default:
      return <Bell className="w-5 h-5 text-muted-foreground" />;
  }
};

const getNotificationBadge = (type: NotificationType) => {
  switch (type) {
    case "match":
      return <Badge variant="default">Match</Badge>;
    case "sold":
      return <Badge className="bg-chart-1/20 text-chart-1 hover:bg-chart-1/30">Sold</Badge>;
    case "buyer":
      return <Badge className="bg-chart-2/20 text-chart-2 hover:bg-chart-2/30">Buyer</Badge>;
    case "payment":
      return <Badge className="bg-chart-1/20 text-chart-1 hover:bg-chart-1/30">Payment</Badge>;
    case "welcome":
      return <Badge className="bg-chart-4/20 text-chart-4 hover:bg-chart-4/30">Welcome</Badge>;
    case "alert":
      return <Badge variant="destructive">Alert</Badge>;
    case "reminder":
      return <Badge className="bg-chart-3/20 text-chart-3 hover:bg-chart-3/30">Reminder</Badge>;
    default:
      return <Badge variant="secondary">Info</Badge>;
  }
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(mockNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const filterNotifications = (filter: string) => {
    if (filter === "all") return notifications;
    if (filter === "unread") return notifications.filter((n) => !n.read);
    return notifications.filter((n) => n.type === filter);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
            <p className="text-muted-foreground mt-1">
              Stay updated with your waste exchange activities
            </p>
          </div>
          <div className="flex items-center gap-3">
            {unreadCount > 0 && (
              <Badge variant="secondary" className="text-sm">
                {unreadCount} unread
              </Badge>
            )}
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark all as read
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-8 gap-1">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">Unread</TabsTrigger>
            <TabsTrigger value="match">Matches</TabsTrigger>
            <TabsTrigger value="payment">Payments</TabsTrigger>
            <TabsTrigger value="sold">Sales</TabsTrigger>
            <TabsTrigger value="buyer">Buyers</TabsTrigger>
            <TabsTrigger value="alert">Alerts</TabsTrigger>
            <TabsTrigger value="reminder">Reminders</TabsTrigger>
          </TabsList>

          {["all", "unread", "match", "payment", "sold", "buyer", "alert", "reminder"].map(
            (filter) => (
              <TabsContent key={filter} value={filter} className="space-y-3">
                {filterNotifications(filter).length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No notifications to display</p>
                    </CardContent>
                  </Card>
                ) : (
                  filterNotifications(filter).map((notification) => (
                    <Card
                      key={notification.id}
                      className={`transition-all duration-200 hover:shadow-md ${
                        !notification.read ? "border-primary/50 bg-primary/5" : ""
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          {/* Icon */}
                          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                            {getNotificationIcon(notification.type)}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              {getNotificationBadge(notification.type)}
                              {!notification.read && (
                                <span className="w-2 h-2 bg-primary rounded-full" />
                              )}
                            </div>
                            <h3 className="font-semibold text-foreground">
                              {notification.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1">
                              {notification.message}
                            </p>
                            <p className="text-xs text-muted-foreground mt-2">
                              {notification.timestamp}
                            </p>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {!notification.read && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => markAsRead(notification.id)}
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteNotification(notification.id)}
                            >
                              <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>
            )
          )}
        </Tabs>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Matches
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold">
                  {notifications.filter((n) => n.type === "match").length}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Items Sold
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-chart-1" />
                <span className="text-2xl font-bold">
                  {notifications.filter((n) => n.type === "sold").length}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Payments Received
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-chart-1" />
                <span className="text-2xl font-bold">
                  {notifications.filter((n) => n.type === "payment").length}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-destructive" />
                <span className="text-2xl font-bold">{unreadCount}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Notifications;
