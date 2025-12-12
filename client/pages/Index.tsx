import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Download,
  Copy,
  Check,
  Zap,
  TrendingUp,
  Users,
  AlertCircle,
  Eye,
  EyeOff,
  ExternalLink,
} from "lucide-react";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Index() {
  const [affiliateCopied, setAffiliateCopied] = useState(false);
  const [licenseCopied, setLicenseCopied] = useState(false);
  const [showLicense, setShowLicense] = useState(false);

  // Mock user data - in production, this would come from auth/API
  const user = {
    name: "John Doe",
    plan: "Professional",
    validity: "2025-12-31",
    apiSubscribed: true,
    licenseKey: "SB-PROD-2024-ABC123XYZ789",
    package: {
      maxChannels: 30,
      features: [
        "Telegram Monitoring",
        "MT5 Integration",
        "Email Support",
        "30 Channels Max",
      ],
    },
  };

  const affiliateData = {
    link: `https://signalbot.com?ref=${user.name.toLowerCase().replace(" ", "")}`,
    commission: 30,
    totalReferrals: 5,
    earnings: 450.75,
  };

  const analyticsData = {
    totalSignals: 156,
    monitoredChannels: 8,
    accountGrowth: 12.5,
    executedTrades: 142,
    successRate: 91,
  };

  const brokers = [
    {
      name: "MetaTrader 5",
      icon: "📈",
      downloadUrl: "#",
      apiSupported: true,
    },
    {
      name: "MetaTrader 4",
      icon: "📊",
      downloadUrl: "#",
      apiSupported: true,
    },
    {
      name: "cTrader",
      icon: "💹",
      downloadUrl: "#",
      apiSupported: true,
    },
  ];

  const handleCopyAffiliate = () => {
    navigator.clipboard.writeText(affiliateData.link);
    setAffiliateCopied(true);
    setTimeout(() => setAffiliateCopied(false), 2000);
  };

  const handleCopyLicense = () => {
    navigator.clipboard.writeText(user.licenseKey);
    setLicenseCopied(true);
    setTimeout(() => setLicenseCopied(false), 2000);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome & Package Info + Broker Integration */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Welcome Card */}
          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <CardHeader>
              <CardTitle className="text-3xl">Welcome, {user.name}</CardTitle>
              <CardDescription className="text-base mt-2">
                Your trading dashboard is ready
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Plan Info */}
              <div className="space-y-4">
                <div className="rounded-lg bg-background/50 p-4 border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">
                      Current Plan
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-3 py-1 text-sm font-semibold text-primary">
                      {user.plan}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Valid until {new Date(user.validity).toLocaleDateString()}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <p className="text-sm font-medium">Included Features:</p>
                  <ul className="space-y-1.5">
                    {user.package.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2.5 text-sm text-foreground"
                      >
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-2 pt-4 border-t border-border">
                <Button className="w-full gradient-primary text-white">
                  Upgrade Plan
                </Button>
                <Link to="/affiliate">
                  <Button variant="outline" className="w-full">
                    <Users className="mr-2 h-4 w-4" />
                    Invite Friend
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Broker Integration Cards */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">
                Broker Integrations
              </h3>
              <p className="text-sm text-muted-foreground">
                Download EA or connect via API
              </p>
            </div>
            <div className="space-y-3">
              {brokers.map((broker) => (
                <Card key={broker.name} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 flex-1">
                        <span className="text-3xl">{broker.icon}</span>
                        <div>
                          <p className="font-semibold text-sm">{broker.name}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 text-xs"
                        >
                          <Download className="mr-1 h-3 w-3" />
                          EA
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className={`h-8 text-xs ${
                            !user.apiSubscribed
                              ? "opacity-50 cursor-not-allowed"
                              : ""
                          }`}
                          disabled={!user.apiSubscribed}
                          title={
                            !user.apiSubscribed
                              ? "Subscribe to API plan to enable"
                              : ""
                          }
                        >
                          <Zap className="mr-1 h-3 w-3" />
                          API
                          {!user.apiSubscribed && (
                            <AlertCircle className="ml-1 h-3 w-3" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* License Key & Expiration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              License Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {/* License Key */}
              <div className="space-y-2">
                <label className="text-sm font-medium">License Key</label>
                <div className="flex gap-2">
                  <input
                    type={showLicense ? "text" : "password"}
                    value={user.licenseKey}
                    readOnly
                    className="flex-1 rounded-lg border border-border bg-muted px-3 py-2 text-sm font-mono"
                  />
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => setShowLicense(!showLicense)}
                    className="h-10 w-10"
                  >
                    {showLicense ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={handleCopyLicense}
                    className="h-10 w-10"
                  >
                    {licenseCopied ? (
                      <Check className="h-4 w-4 text-success" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Expiration Date */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  License Expiration
                </label>
                <div className="rounded-lg border border-border bg-muted px-3 py-2">
                  <p className="text-sm font-semibold">
                    {new Date(user.validity).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {Math.ceil(
                      (new Date(user.validity).getTime() -
                        new Date().getTime()) /
                        (1000 * 60 * 60 * 24),
                    )}{" "}
                    days remaining
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mini Analytics */}
        <Card>
          <CardHeader>
            <CardTitle>Trading Activity Overview</CardTitle>
            <CardDescription>Your performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              {/* Total Signals */}
              <div className="rounded-lg border border-border p-4">
                <p className="text-xs text-muted-foreground uppercase font-medium">
                  Total Signals
                </p>
                <p className="text-3xl font-bold mt-2">
                  {analyticsData.totalSignals}
                </p>
              </div>

              {/* Monitored Channels */}
              <div className="rounded-lg border border-border p-4">
                <p className="text-xs text-muted-foreground uppercase font-medium">
                  Monitored Channels
                </p>
                <p className="text-3xl font-bold mt-2">
                  {analyticsData.monitoredChannels}
                </p>
              </div>

              {/* Account Growth */}
              <div className="rounded-lg border border-border p-4 bg-gradient-to-br from-success/10 to-success/5">
                <p className="text-xs text-muted-foreground uppercase font-medium">
                  Account Growth
                </p>
                <div className="flex items-baseline gap-1 mt-2">
                  <p className="text-3xl font-bold text-success">
                    +{analyticsData.accountGrowth}%
                  </p>
                  <TrendingUp className="h-4 w-4 text-success" />
                </div>
              </div>

              {/* Success Rate */}
              <div className="rounded-lg border border-border p-4">
                <p className="text-xs text-muted-foreground uppercase font-medium">
                  Success Rate
                </p>
                <p className="text-3xl font-bold mt-2">
                  {analyticsData.successRate}%
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Executed vs Total</span>
                <span className="text-sm text-muted-foreground">
                  {analyticsData.executedTrades}/{analyticsData.totalSignals}
                </span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent"
                  style={{
                    width: `${(analyticsData.executedTrades / analyticsData.totalSignals) * 100}%`,
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mini Affiliate Dashboard */}
        <Card className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-200 dark:border-amber-900/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              Affiliate Program
            </CardTitle>
            <CardDescription>
              Earn {affiliateData.commission}% commission on every referral
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Affiliate Link */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Your Affiliate Link</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={affiliateData.link}
                  readOnly
                  className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm font-mono"
                />
                <Button
                  onClick={handleCopyAffiliate}
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  {affiliateCopied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-background/50 p-3 border border-border">
                <p className="text-xs text-muted-foreground">Commission Rate</p>
                <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
                  {affiliateData.commission}%
                </p>
              </div>
              <div className="rounded-lg bg-background/50 p-3 border border-border">
                <p className="text-xs text-muted-foreground">Referrals</p>
                <p className="text-2xl font-bold mt-1">
                  {affiliateData.totalReferrals}
                </p>
              </div>
              <div className="rounded-lg bg-background/50 p-3 border border-border">
                <p className="text-xs text-muted-foreground">Total Earnings</p>
                <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
                  ${affiliateData.earnings.toFixed(2)}
                </p>
              </div>
            </div>

            <Link to="/affiliate">
              <Button
                className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                size="lg"
              >
                View Full Affiliate Dashboard
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* API Subscription Alert */}
        {!user.apiSubscribed && (
          <Alert className="border-amber-200 bg-amber-50 dark:bg-amber-950/20">
            <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <AlertDescription className="text-amber-900 dark:text-amber-200">
              Upgrade your plan to unlock API connectivity for MetaTrader 4, 5,
              and cTrader.{" "}
              <Button
                variant="link"
                className="h-auto p-0 text-amber-700 dark:text-amber-300"
              >
                Learn more
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Bottom CTA Buttons */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Link to="/setup">
            <Button
              className="w-full gradient-primary text-white h-12"
              size="lg"
            >
              <Zap className="mr-2 h-5 w-5" />
              Complete Setup Wizard
            </Button>
          </Link>
          <Button variant="outline" className="w-full h-12" size="lg">
            Browse Marketplace
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </Layout>
  );
}
