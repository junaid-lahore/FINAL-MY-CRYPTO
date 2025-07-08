import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Settings as SettingsIcon,
  User,
  Shield,
  Bell,
  Globe,
  Smartphone,
  Mail,
  Key,
  CreditCard,
  Download,
  Upload,
  Save,
  CheckCircle,
  AlertTriangle,
  Eye,
  EyeOff,
  Camera,
  Edit,
} from "lucide-react";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    push: true,
    priceAlerts: true,
    tradingAlerts: true,
    securityAlerts: true,
    marketNews: false,
  });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Mock user data
  const [userProfile, setUserProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    country: "United States",
    timezone: "UTC-08:00",
    language: "English",
    avatar:
      "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg",
    verified: true,
    vipLevel: "Gold",
    memberSince: "March 2024",
  });

  // Mock security settings
  const [securitySettings, setSecuritySettings] = useState({
    twoFactor: true,
    emailVerification: true,
    smsVerification: true,
    biometric: false,
    sessionTimeout: "30",
    loginNotifications: true,
  });

  const [apiKeys, setApiKeys] = useState([
    {
      id: 1,
      name: "Trading Bot API",
      key: "ak_live_****************************3f2a",
      permissions: ["read", "trade"],
      lastUsed: "2 hours ago",
      status: "active",
    },
    {
      id: 2,
      name: "Portfolio Tracker",
      key: "ak_live_****************************8b9c",
      permissions: ["read"],
      lastUsed: "1 day ago",
      status: "active",
    },
  ]);

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-futuristic-black to-slate-900 text-slate-100">
        <div className="container mx-auto p-6 max-w-6xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-futuristic-text mb-2">
                <SettingsIcon className="inline mr-3 h-8 w-8 text-cyan-500" />
                Account Settings
              </h1>
              <p className="text-futuristic-text-muted">
                Manage your account preferences and security settings
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Badge
                variant="outline"
                className="bg-green-500/20 text-green-400 border-green-500/30"
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                Account Verified
              </Badge>
            </div>
          </div>

          {/* Main Content */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-slate-900/50 border border-slate-700/50 mb-6 p-1">
              <TabsTrigger
                value="profile"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                <User className="w-4 h-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger
                value="security"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                <Shield className="w-4 h-4 mr-2" />
                Security
              </TabsTrigger>
              <TabsTrigger
                value="notifications"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </TabsTrigger>
              <TabsTrigger
                value="api"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                <Key className="w-4 h-4 mr-2" />
                API Keys
              </TabsTrigger>
              <TabsTrigger
                value="preferences"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                <Globe className="w-4 h-4 mr-2" />
                Preferences
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Picture */}
                <div className="lg:col-span-1">
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Profile Picture
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center space-y-4">
                      <div className="relative mx-auto w-32 h-32">
                        <Avatar className="w-32 h-32 border-4 border-cyan-500/50">
                          <AvatarImage
                            src={userProfile.avatar}
                            alt={userProfile.firstName}
                          />
                          <AvatarFallback className="bg-cyan-500/20 text-cyan-400 text-2xl">
                            {userProfile.firstName[0]}
                            {userProfile.lastName[0]}
                          </AvatarFallback>
                        </Avatar>
                        <Button
                          size="sm"
                          className="absolute bottom-0 right-0 rounded-full bg-cyan-600 hover:bg-cyan-700"
                        >
                          <Camera className="w-4 h-4" />
                        </Button>
                      </div>

                      <div>
                        <div className="text-lg font-semibold text-slate-100">
                          {userProfile.firstName} {userProfile.lastName}
                        </div>
                        <div className="text-slate-400">
                          {userProfile.email}
                        </div>
                        <div className="flex items-center justify-center space-x-2 mt-2">
                          <Badge
                            variant="outline"
                            className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                          >
                            {userProfile.vipLevel} Member
                          </Badge>
                          {userProfile.verified && (
                            <Badge
                              variant="outline"
                              className="bg-green-500/20 text-green-400 border-green-500/30"
                            >
                              Verified
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Button
                          variant="outline"
                          className="w-full border-slate-700 text-slate-300"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Upload New Photo
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full border-slate-700 text-slate-300"
                        >
                          Remove Photo
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Personal Information */}
                <div className="lg:col-span-2">
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Personal Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-slate-300 text-sm">
                            First Name
                          </Label>
                          <Input
                            value={userProfile.firstName}
                            onChange={(e) =>
                              setUserProfile({
                                ...userProfile,
                                firstName: e.target.value,
                              })
                            }
                            className="bg-slate-800 border-slate-700 text-slate-100 mt-2"
                          />
                        </div>
                        <div>
                          <Label className="text-slate-300 text-sm">
                            Last Name
                          </Label>
                          <Input
                            value={userProfile.lastName}
                            onChange={(e) =>
                              setUserProfile({
                                ...userProfile,
                                lastName: e.target.value,
                              })
                            }
                            className="bg-slate-800 border-slate-700 text-slate-100 mt-2"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-slate-300 text-sm">
                          Email Address
                        </Label>
                        <div className="flex items-center space-x-2 mt-2">
                          <Input
                            value={userProfile.email}
                            readOnly
                            className="bg-slate-800 border-slate-700 text-slate-100 flex-1"
                          />
                          <Badge
                            variant="outline"
                            className="bg-green-500/20 text-green-400 border-green-500/30"
                          >
                            Verified
                          </Badge>
                        </div>
                      </div>

                      <div>
                        <Label className="text-slate-300 text-sm">
                          Phone Number
                        </Label>
                        <div className="flex items-center space-x-2 mt-2">
                          <Input
                            value={userProfile.phone}
                            onChange={(e) =>
                              setUserProfile({
                                ...userProfile,
                                phone: e.target.value,
                              })
                            }
                            className="bg-slate-800 border-slate-700 text-slate-100 flex-1"
                          />
                          <Badge
                            variant="outline"
                            className="bg-green-500/20 text-green-400 border-green-500/30"
                          >
                            Verified
                          </Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-slate-300 text-sm">
                            Country
                          </Label>
                          <Select
                            value={userProfile.country}
                            onValueChange={(value) =>
                              setUserProfile({
                                ...userProfile,
                                country: value,
                              })
                            }
                          >
                            <SelectTrigger className="bg-slate-800 border-slate-700 mt-2">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-800 border-slate-700">
                              <SelectItem value="United States">
                                United States
                              </SelectItem>
                              <SelectItem value="Canada">Canada</SelectItem>
                              <SelectItem value="United Kingdom">
                                United Kingdom
                              </SelectItem>
                              <SelectItem value="Germany">Germany</SelectItem>
                              <SelectItem value="France">France</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-slate-300 text-sm">
                            Timezone
                          </Label>
                          <Select
                            value={userProfile.timezone}
                            onValueChange={(value) =>
                              setUserProfile({
                                ...userProfile,
                                timezone: value,
                              })
                            }
                          >
                            <SelectTrigger className="bg-slate-800 border-slate-700 mt-2">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-800 border-slate-700">
                              <SelectItem value="UTC-08:00">
                                Pacific Time (UTC-8)
                              </SelectItem>
                              <SelectItem value="UTC-07:00">
                                Mountain Time (UTC-7)
                              </SelectItem>
                              <SelectItem value="UTC-06:00">
                                Central Time (UTC-6)
                              </SelectItem>
                              <SelectItem value="UTC-05:00">
                                Eastern Time (UTC-5)
                              </SelectItem>
                              <SelectItem value="UTC+00:00">
                                UTC (UTC+0)
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <Button className="bg-cyan-600 hover:bg-cyan-700">
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Two-Factor Authentication */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-100">
                      Two-Factor Authentication
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Smartphone className="w-5 h-5 text-cyan-500" />
                        <div>
                          <div className="text-slate-100 font-medium">
                            Authenticator App
                          </div>
                          <div className="text-slate-400 text-sm">
                            Google Authenticator, Authy
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant="outline"
                          className="bg-green-500/20 text-green-400 border-green-500/30"
                        >
                          Enabled
                        </Badge>
                        <Switch
                          checked={securitySettings.twoFactor}
                          onCheckedChange={(checked) =>
                            setSecuritySettings({
                              ...securitySettings,
                              twoFactor: checked,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Mail className="w-5 h-5 text-cyan-500" />
                        <div>
                          <div className="text-slate-100 font-medium">
                            Email Verification
                          </div>
                          <div className="text-slate-400 text-sm">
                            Verify via email
                          </div>
                        </div>
                      </div>
                      <Switch
                        checked={securitySettings.emailVerification}
                        onCheckedChange={(checked) =>
                          setSecuritySettings({
                            ...securitySettings,
                            emailVerification: checked,
                          })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Smartphone className="w-5 h-5 text-cyan-500" />
                        <div>
                          <div className="text-slate-100 font-medium">
                            SMS Verification
                          </div>
                          <div className="text-slate-400 text-sm">
                            Verify via SMS
                          </div>
                        </div>
                      </div>
                      <Switch
                        checked={securitySettings.smsVerification}
                        onCheckedChange={(checked) =>
                          setSecuritySettings({
                            ...securitySettings,
                            smsVerification: checked,
                          })
                        }
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Password & Security */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-100">
                      Password & Security
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-slate-300 text-sm">
                        Current Password
                      </Label>
                      <div className="relative mt-2">
                        <Input
                          type={showCurrentPassword ? "text" : "password"}
                          placeholder="Enter current password"
                          className="bg-slate-800 border-slate-700 text-slate-100 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowCurrentPassword(!showCurrentPassword)
                          }
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400"
                        >
                          {showCurrentPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-slate-300 text-sm">
                        New Password
                      </Label>
                      <div className="relative mt-2">
                        <Input
                          type={showNewPassword ? "text" : "password"}
                          placeholder="Enter new password"
                          className="bg-slate-800 border-slate-700 text-slate-100 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400"
                        >
                          {showNewPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-slate-300 text-sm">
                        Confirm New Password
                      </Label>
                      <Input
                        type="password"
                        placeholder="Confirm new password"
                        className="bg-slate-800 border-slate-700 text-slate-100 mt-2"
                      />
                    </div>

                    <Button className="w-full bg-cyan-600 hover:bg-cyan-700">
                      Update Password
                    </Button>

                    <div className="border-t border-slate-700 pt-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Label className="text-slate-300 text-sm">
                            Session Timeout
                          </Label>
                          <Select
                            value={securitySettings.sessionTimeout}
                            onValueChange={(value) =>
                              setSecuritySettings({
                                ...securitySettings,
                                sessionTimeout: value,
                              })
                            }
                          >
                            <SelectTrigger className="w-32 bg-slate-800 border-slate-700">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-800 border-slate-700">
                              <SelectItem value="15">15 min</SelectItem>
                              <SelectItem value="30">30 min</SelectItem>
                              <SelectItem value="60">1 hour</SelectItem>
                              <SelectItem value="240">4 hours</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="flex items-center justify-between">
                          <Label className="text-slate-300 text-sm">
                            Login Notifications
                          </Label>
                          <Switch
                            checked={securitySettings.loginNotifications}
                            onCheckedChange={(checked) =>
                              setSecuritySettings({
                                ...securitySettings,
                                loginNotifications: checked,
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Account Status */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-slate-100">
                      Account Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="w-6 h-6 text-green-500" />
                          <div>
                            <div className="font-semibold text-green-400">
                              Identity Verified
                            </div>
                            <div className="text-green-300 text-sm">
                              Full trading access
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="w-6 h-6 text-green-500" />
                          <div>
                            <div className="font-semibold text-green-400">
                              Email Verified
                            </div>
                            <div className="text-green-300 text-sm">
                              Account notifications enabled
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="w-6 h-6 text-green-500" />
                          <div>
                            <div className="font-semibold text-green-400">
                              Phone Verified
                            </div>
                            <div className="text-green-300 text-sm">
                              SMS alerts active
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications">
              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-slate-100">
                    Notification Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Communication Preferences */}
                    <div className="space-y-6">
                      <h3 className="text-lg font-semibold text-slate-100">
                        Communication Methods
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Mail className="w-5 h-5 text-cyan-500" />
                            <div>
                              <div className="text-slate-100 font-medium">
                                Email Notifications
                              </div>
                              <div className="text-slate-400 text-sm">
                                Receive updates via email
                              </div>
                            </div>
                          </div>
                          <Switch
                            checked={notifications.email}
                            onCheckedChange={(checked) =>
                              setNotifications({
                                ...notifications,
                                email: checked,
                              })
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Smartphone className="w-5 h-5 text-cyan-500" />
                            <div>
                              <div className="text-slate-100 font-medium">
                                SMS Notifications
                              </div>
                              <div className="text-slate-400 text-sm">
                                Receive alerts via SMS
                              </div>
                            </div>
                          </div>
                          <Switch
                            checked={notifications.sms}
                            onCheckedChange={(checked) =>
                              setNotifications({
                                ...notifications,
                                sms: checked,
                              })
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Bell className="w-5 h-5 text-cyan-500" />
                            <div>
                              <div className="text-slate-100 font-medium">
                                Push Notifications
                              </div>
                              <div className="text-slate-400 text-sm">
                                Browser push notifications
                              </div>
                            </div>
                          </div>
                          <Switch
                            checked={notifications.push}
                            onCheckedChange={(checked) =>
                              setNotifications({
                                ...notifications,
                                push: checked,
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>

                    {/* Alert Types */}
                    <div className="space-y-6">
                      <h3 className="text-lg font-semibold text-slate-100">
                        Alert Types
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
                          <div>
                            <div className="text-slate-100 font-medium">
                              Price Alerts
                            </div>
                            <div className="text-slate-400 text-sm">
                              Cryptocurrency price changes
                            </div>
                          </div>
                          <Switch
                            checked={notifications.priceAlerts}
                            onCheckedChange={(checked) =>
                              setNotifications({
                                ...notifications,
                                priceAlerts: checked,
                              })
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
                          <div>
                            <div className="text-slate-100 font-medium">
                              Trading Alerts
                            </div>
                            <div className="text-slate-400 text-sm">
                              Order fills and trading activity
                            </div>
                          </div>
                          <Switch
                            checked={notifications.tradingAlerts}
                            onCheckedChange={(checked) =>
                              setNotifications({
                                ...notifications,
                                tradingAlerts: checked,
                              })
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
                          <div>
                            <div className="text-slate-100 font-medium">
                              Security Alerts
                            </div>
                            <div className="text-slate-400 text-sm">
                              Login attempts and security events
                            </div>
                          </div>
                          <Switch
                            checked={notifications.securityAlerts}
                            onCheckedChange={(checked) =>
                              setNotifications({
                                ...notifications,
                                securityAlerts: checked,
                              })
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
                          <div>
                            <div className="text-slate-100 font-medium">
                              Market News
                            </div>
                            <div className="text-slate-400 text-sm">
                              Cryptocurrency market updates
                            </div>
                          </div>
                          <Switch
                            checked={notifications.marketNews}
                            onCheckedChange={(checked) =>
                              setNotifications({
                                ...notifications,
                                marketNews: checked,
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-700">
                    <Button className="bg-cyan-600 hover:bg-cyan-700">
                      <Save className="w-4 h-4 mr-2" />
                      Save Notification Preferences
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* API Keys Tab */}
            <TabsContent value="api">
              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-slate-100">API Keys</CardTitle>
                    <Button className="bg-cyan-600 hover:bg-cyan-700">
                      <Key className="w-4 h-4 mr-2" />
                      Create New API Key
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {apiKeys.map((key) => (
                      <div
                        key={key.id}
                        className="p-4 bg-slate-800/30 border border-slate-700/50 rounded-lg"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <div className="text-slate-100 font-medium">
                                {key.name}
                              </div>
                              <Badge
                                variant="outline"
                                className={`${
                                  key.status === "active"
                                    ? "bg-green-500/20 text-green-400 border-green-500/30"
                                    : "bg-red-500/20 text-red-400 border-red-500/30"
                                }`}
                              >
                                {key.status}
                              </Badge>
                            </div>
                            <div className="text-slate-400 text-sm font-mono">
                              {key.key}
                            </div>
                            <div className="flex items-center space-x-4 mt-2 text-xs text-slate-500">
                              <span>
                                Permissions: {key.permissions.join(", ")}
                              </span>
                              <span>Last used: {key.lastUsed}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-slate-400 hover:text-slate-100"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-400 hover:text-red-300"
                            >
                              Delete
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {apiKeys.length === 0 && (
                      <div className="text-center py-12">
                        <Key className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                        <div className="text-slate-400 mb-2">
                          No API keys created yet
                        </div>
                        <div className="text-slate-500 text-sm">
                          Create an API key to integrate with external
                          applications
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <div className="font-semibold text-blue-400 mb-1">
                          API Security Notice
                        </div>
                        <div className="text-blue-300">
                          Keep your API keys secure and never share them with
                          anyone. Only grant the minimum permissions necessary
                          for your use case.
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Preferences Tab */}
            <TabsContent value="preferences">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Display Preferences */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-100">
                      Display Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-slate-300 text-sm">Language</Label>
                      <Select
                        value={userProfile.language}
                        onValueChange={(value) =>
                          setUserProfile({ ...userProfile, language: value })
                        }
                      >
                        <SelectTrigger className="bg-slate-800 border-slate-700 mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700">
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="Spanish">Español</SelectItem>
                          <SelectItem value="French">Français</SelectItem>
                          <SelectItem value="German">Deutsch</SelectItem>
                          <SelectItem value="Chinese">中文</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-slate-300 text-sm">
                        Date Format
                      </Label>
                      <Select defaultValue="MM/DD/YYYY">
                        <SelectTrigger className="bg-slate-800 border-slate-700 mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700">
                          <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                          <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                          <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-slate-300 text-sm">
                        Number Format
                      </Label>
                      <Select defaultValue="1,234.56">
                        <SelectTrigger className="bg-slate-800 border-slate-700 mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700">
                          <SelectItem value="1,234.56">1,234.56</SelectItem>
                          <SelectItem value="1.234,56">1.234,56</SelectItem>
                          <SelectItem value="1 234.56">1 234.56</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Trading Preferences */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-100">
                      Trading Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-slate-300 text-sm">
                        Default Order Type
                      </Label>
                      <Select defaultValue="limit">
                        <SelectTrigger className="bg-slate-800 border-slate-700 mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700">
                          <SelectItem value="market">Market</SelectItem>
                          <SelectItem value="limit">Limit</SelectItem>
                          <SelectItem value="stop">Stop Limit</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-slate-300 text-sm">
                        Chart Theme
                      </Label>
                      <Select defaultValue="dark">
                        <SelectTrigger className="bg-slate-800 border-slate-700 mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700">
                          <SelectItem value="dark">Dark</SelectItem>
                          <SelectItem value="light">Light</SelectItem>
                          <SelectItem value="auto">Auto</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-slate-300 text-sm">
                        Default Timeframe
                      </Label>
                      <Select defaultValue="1h">
                        <SelectTrigger className="bg-slate-800 border-slate-700 mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700">
                          <SelectItem value="1m">1 Minute</SelectItem>
                          <SelectItem value="5m">5 Minutes</SelectItem>
                          <SelectItem value="15m">15 Minutes</SelectItem>
                          <SelectItem value="1h">1 Hour</SelectItem>
                          <SelectItem value="4h">4 Hours</SelectItem>
                          <SelectItem value="1d">1 Day</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Data Export */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-slate-100">
                      Data & Privacy
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Button
                        variant="outline"
                        className="border-slate-700 text-slate-300 h-auto py-4 flex flex-col items-center space-y-2"
                      >
                        <Download className="w-6 h-6" />
                        <span>Export Data</span>
                        <span className="text-xs text-slate-500">
                          Download your account data
                        </span>
                      </Button>

                      <Button
                        variant="outline"
                        className="border-slate-700 text-slate-300 h-auto py-4 flex flex-col items-center space-y-2"
                      >
                        <Shield className="w-6 h-6" />
                        <span>Privacy Settings</span>
                        <span className="text-xs text-slate-500">
                          Manage data usage
                        </span>
                      </Button>

                      <Button
                        variant="outline"
                        className="border-red-700 text-red-400 h-auto py-4 flex flex-col items-center space-y-2 hover:bg-red-500/10"
                      >
                        <AlertTriangle className="w-6 h-6" />
                        <span>Delete Account</span>
                        <span className="text-xs text-red-500">
                          Permanently delete
                        </span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;
