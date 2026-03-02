import React from 'react';
import { Link } from 'react-router-dom';
import { useAdminAuth } from '@/context/AdminAuthContext';
import { useAdminGetDashboardStats } from '@/hooks';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Users,
  Package,
  Mail,
  Briefcase,
  ArrowRight,
  Activity,
  Plane,
  Car,
  Bus,
  Train,
  Hotel,
  FileText,
  Phone,
  Map,
  Bell,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';

// ─── Small helpers ────────────────────────────────────────────────────────────

const StatCard = ({ title, value, icon: Icon, iconBg, iconColor, href, badge }) => {
  const inner = (
    <Card className={href ? 'transition-transform hover:scale-[1.02] cursor-pointer' : ''}>
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className={`${iconBg} p-2 rounded-lg`}>
          <Icon className={`h-4 w-4 ${iconColor}`} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-bold">{value ?? '—'}</span>
          {badge != null && badge > 0 && (
            <Badge variant="destructive" className="mb-1 text-xs">
              {badge} new
            </Badge>
          )}
        </div>
        {href && (
          <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
            View details <ArrowRight className="h-3 w-3" />
          </p>
        )}
      </CardContent>
    </Card>
  );
  return href ? <Link to={href}>{inner}</Link> : inner;
};

const CardSkeleton = () => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-8 w-8 rounded-lg" />
    </CardHeader>
    <CardContent>
      <Skeleton className="h-8 w-16 mt-1" />
    </CardContent>
  </Card>
);

// ─── Main component ───────────────────────────────────────────────────────────

const Dashbord = () => {
  const { admin } = useAdminAuth();
  const { data, isLoading, isError, refetch, isFetching } = useAdminGetDashboardStats();

  const stats = data?.data;

  // notification items from API (already filtered to count > 0)
  const notifications = stats?.notifications?.items ?? [];

  return (
    <div className="space-y-6">

      {/* ── Welcome bar ── */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl">Welcome back, Admin!</CardTitle>
            <CardDescription>
              Logged in as <span className="font-semibold">{admin?.email}</span>
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </CardHeader>
      </Card>

      {/* ── Error state ── */}
      {isError && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="flex items-center gap-3 py-4">
            <AlertCircle className="h-5 w-5 text-destructive shrink-0" />
            <p className="text-sm text-destructive flex-1">Failed to load dashboard stats.</p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Retry
            </Button>
          </CardContent>
        </Card>
      )}

      {/* ── Notification bar (only when there are pending/new items) ── */}
      {!isLoading && !isError && notifications.length > 0 && (
        <Card className="border-orange-400/50 bg-orange-50/50 dark:bg-orange-950/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-orange-700 dark:text-orange-400">
              <Bell className="h-4 w-4" />
              Pending Actions
              <Badge variant="destructive" className="ml-1">
                {stats.notifications.total}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {notifications.map((item) => (
                <Link key={item.key} to={item.link}>
                  <Badge
                    variant="outline"
                    className="gap-1.5 border-orange-300 text-orange-700 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-orange-900/30 cursor-pointer text-xs py-1 px-2"
                  >
                    <span className="font-bold">{item.count}</span>
                    {item.label}
                    <ArrowRight className="h-3 w-3" />
                  </Badge>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* ── Top stats grid ── */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)
        ) : (
          <>
            <StatCard
              title="Active Packages"
              value={stats?.packages?.total}
              icon={Package}
              iconBg="bg-green-500/10"
              iconColor="text-green-600"
              href="/admin/packages"
            />
            <StatCard
              title="Verified Users"
              value={stats?.users?.total}
              icon={Users}
              iconBg="bg-blue-500/10"
              iconColor="text-blue-600"
            />
            <StatCard
              title="Enquiries"
              value={stats?.enquiries?.total}
              icon={Mail}
              iconBg="bg-purple-500/10"
              iconColor="text-purple-600"
              href="/admin/enquiries"
              badge={stats?.enquiries?.pending}
            />
            <StatCard
              title="Package Requests"
              value={stats?.packageRequests?.total}
              icon={FileText}
              iconBg="bg-indigo-500/10"
              iconColor="text-indigo-600"
              href="/admin/package-requests"
              badge={stats?.packageRequests?.pending}
            />
          </>
        )}
      </div>

      {/* ── Bookings grid ── */}
      <div>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Booking Requests
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => <CardSkeleton key={i} />)
          ) : (
            <>
              <StatCard
                title="Flight Bookings"
                value={stats?.bookings?.flight?.total}
                icon={Plane}
                iconBg="bg-sky-500/10"
                iconColor="text-sky-600"
                href="/admin/bookings/flight"
                badge={stats?.bookings?.flight?.new}
              />
              <StatCard
                title="Car Bookings"
                value={stats?.bookings?.car?.total}
                icon={Car}
                iconBg="bg-amber-500/10"
                iconColor="text-amber-600"
                href="/admin/bookings/car"
                badge={stats?.bookings?.car?.new}
              />
              <StatCard
                title="Bus Bookings"
                value={stats?.bookings?.bus?.total}
                icon={Bus}
                iconBg="bg-lime-500/10"
                iconColor="text-lime-600"
                href="/admin/bookings/bus"
                badge={stats?.bookings?.bus?.new}
              />
              <StatCard
                title="Train Bookings"
                value={stats?.bookings?.train?.total}
                icon={Train}
                iconBg="bg-teal-500/10"
                iconColor="text-teal-600"
                href="/admin/bookings/train"
                badge={stats?.bookings?.train?.new}
              />
              <StatCard
                title="Hotel Bookings"
                value={stats?.bookings?.hotel?.total}
                icon={Hotel}
                iconBg="bg-rose-500/10"
                iconColor="text-rose-600"
                href="/admin/bookings/hotel"
                badge={stats?.bookings?.hotel?.new}
              />
            </>
          )}
        </div>
      </div>

      {/* ── Other requests grid ── */}
      <div>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Other Requests
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)
          ) : (
            <>
              <StatCard
                title="Affiliation Requests"
                value={stats?.affiliationRequests?.total}
                icon={Briefcase}
                iconBg="bg-orange-500/10"
                iconColor="text-orange-600"
                href="/admin/affiliation-requests"
                badge={stats?.affiliationRequests?.pending}
              />
              <StatCard
                title="Call / Phone Requests"
                value={stats?.phoneSubmissions?.total}
                icon={Phone}
                iconBg="bg-cyan-500/10"
                iconColor="text-cyan-600"
                href="/admin/phones-requests"
                badge={stats?.phoneSubmissions?.pending}
              />
              <StatCard
                title="Trip Requests"
                value={stats?.tripRequests?.total}
                icon={Map}
                iconBg="bg-violet-500/10"
                iconColor="text-violet-600"
                href="/admin/trip-requests"
                badge={stats?.tripRequests?.pending}
              />
            </>
          )}
        </div>
      </div>

      {/* ── System overview ── */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Activity className="h-5 w-5" />
            System Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-3">
          <div className="flex items-center justify-between px-4 py-3 bg-accent rounded-lg">
            <span className="text-sm text-muted-foreground">System Status</span>
            <Badge variant="default" className="bg-green-500 gap-1.5">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              Active
            </Badge>
          </div>
          <div className="flex items-center justify-between px-4 py-3 bg-accent rounded-lg">
            <span className="text-sm text-muted-foreground">Total Bookings</span>
            <span className="text-sm font-semibold">
              {isLoading ? <Skeleton className="h-4 w-8 inline-block" /> : (stats?.totalBookings ?? '—')}
            </span>
          </div>
          <div className="flex items-center justify-between px-4 py-3 bg-accent rounded-lg">
            <span className="text-sm text-muted-foreground">Stats Updated</span>
            <span className="text-sm font-medium">
              {isLoading
                ? '...'
                : stats?.generatedAt
                  ? new Date(stats.generatedAt).toLocaleTimeString()
                  : '—'}
            </span>
          </div>
        </CardContent>
      </Card>

    </div>
  );
};

export default Dashbord;