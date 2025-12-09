import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, MoreVertical, Search, Users, Zap, Grid3x3 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

const BatchPublish = () => {
  const [hasAccounts, setHasAccounts] = useState(true);

  // Sample account data
  const accounts = [
    {
      id: 1,
      platform: "TikTok",
      username: "@travel_trip_com",
      displayName: "Trip旅行",
      followers: "128.5K",
      status: "已授权",
      avatar: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop",
      statusColor: "text-green-600",
      group: "AI批量组"
    },
    {
      id: 2,
      platform: "Instagram",
      username: "@trip.global",
      displayName: "Trip Global",
      followers: "95.3K",
      status: "已授权",
      avatar: "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=100&h=100&fit=crop",
      statusColor: "text-green-600",
      group: "英铁运营组"
    },
    {
      id: 3,
      platform: "YouTube",
      username: "@TripTravel",
      displayName: "Trip Travel Channel",
      followers: "256.8K",
      status: "已授权",
      avatar: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=100&h=100&fit=crop",
      statusColor: "text-green-600",
      group: "西铁运营组"
    },
    {
      id: 4,
      platform: "TikTok",
      username: "@trip_hk",
      displayName: "Trip HK",
      followers: "67.2K",
      status: "待授权",
      avatar: "https://images.unsplash.com/photo-1611605698323-b1e99cfd37ea?w=100&h=100&fit=crop",
      statusColor: "text-orange-600",
      group: "港铁运营组"
    },
  ];

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-8 py-6 border-b border-border/60">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h2 className="text-3xl font-bold mb-2">账号管理</h2>
            <p className="text-sm text-muted-foreground">可以在此管理各个媒体的账号</p>
          </div>
          <div className="flex items-center gap-3">
            <Button className="bg-gradient-primary text-white hover:opacity-90 shadow-lg shadow-primary/30">
              <Plus className="w-4 h-4 mr-2" />
              添加账号
            </Button>
            <Button variant="outline" size="icon" className="border-border/60">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="px-8 py-4 border-b border-border/60 bg-muted/20">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            {/* All Accounts Filter */}
            <Select defaultValue="all">
              <SelectTrigger className="w-[140px] bg-background">
                <SelectValue placeholder="所有账号" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">所有账号</SelectItem>
                <SelectItem value="tiktok">TikTok</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
              </SelectContent>
            </Select>

            {/* Authorization Time Filter */}
            <Select defaultValue="all-time">
              <SelectTrigger className="w-[140px] bg-background">
                <SelectValue placeholder="按授权时间" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-time">全部时间</SelectItem>
                <SelectItem value="today">今天</SelectItem>
                <SelectItem value="week">本周</SelectItem>
                <SelectItem value="month">本月</SelectItem>
              </SelectContent>
            </Select>

            {/* Account Group Filter */}
            <Select defaultValue="all-groups">
              <SelectTrigger className="w-[140px] bg-background">
                <SelectValue placeholder="账号分组" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-groups">全部分组</SelectItem>
                <SelectItem value="group1">AI批量组</SelectItem>
                <SelectItem value="group2">英铁运营组</SelectItem>
                <SelectItem value="group3">西铁运营组</SelectItem>
                <SelectItem value="group4">港铁运营组</SelectItem>
              </SelectContent>
            </Select>

            {/* Display Name Filter */}
            <Select defaultValue="priority">
              <SelectTrigger className="w-[160px] bg-background">
                <SelectValue placeholder="优先展示名称" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="priority">优先展示名称</SelectItem>
                <SelectItem value="username">用户名</SelectItem>
                <SelectItem value="platform">平台名</SelectItem>
              </SelectContent>
            </Select>

            {/* Search */}
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="搜索账号..." 
                className="pl-9 bg-background"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-primary">
              <Zap className="w-4 h-4 mr-2" />
              自动化
            </Button>
            <Button variant="ghost" size="sm" className="text-primary">
              <Grid3x3 className="w-4 h-4 mr-2" />
              分组
            </Button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      {hasAccounts ? (
        <div className="flex-1 overflow-auto px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {accounts.map((account) => (
              <div
                key={account.id}
                className="group relative bg-card border border-border/60 rounded-xl p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300"
              >
                {/* Platform Badge */}
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
                    {account.platform}
                  </span>
                </div>

                {/* Avatar */}
                <div className="mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-primary p-0.5">
                    <img
                      src={account.avatar}
                      alt={account.displayName}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>

                {/* Account Info */}
                <div className="mb-4">
                  <h3 className="font-semibold text-lg mb-1">{account.displayName}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{account.username}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">{account.followers}</span>
                    </div>
                    <span className={`font-medium ${account.statusColor}`}>
                      {account.status}
                    </span>
                  </div>
                </div>

                {/* Group Tag */}
                <div className="mb-4">
                  <span className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground">
                    {account.group}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-4 border-t border-border/60">
                  <Button variant="outline" size="sm" className="flex-1">
                    管理
                  </Button>
                  <Button variant="outline" size="icon">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center px-8 py-12">
          <div className="text-center max-w-md">
            {/* Illustration */}
            <div className="mb-8 relative">
              <div className="w-64 h-64 mx-auto relative">
                {/* Shadow */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-8 bg-muted/40 rounded-full blur-xl" />
                
                {/* Person Illustration */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                  <div className="relative">
                    {/* Body */}
                    <div className="w-20 h-32 bg-gradient-to-br from-primary/80 to-primary rounded-t-full relative">
                      {/* Arms */}
                      <div className="absolute -left-8 top-8 w-8 h-2 bg-primary/80 rounded-full rotate-45" />
                      <div className="absolute -right-8 top-8 w-8 h-2 bg-primary/80 rounded-full -rotate-45" />
                    </div>
                    
                    {/* Head */}
                    <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-primary/60 to-primary/40 rounded-full">
                      {/* Hair */}
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-14 h-8 bg-primary/80 rounded-t-full" />
                      {/* Eyes */}
                      <div className="absolute top-6 left-4 w-1.5 h-1.5 bg-background rounded-full" />
                      <div className="absolute top-6 right-4 w-1.5 h-1.5 bg-background rounded-full" />
                    </div>
                    
                    {/* Tool/Phone in hand */}
                    <div className="absolute -right-12 top-6 w-6 h-10 bg-primary/60 rounded-lg border-2 border-primary/40" />
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-12 right-8 w-12 h-12 bg-primary/10 rounded-full" />
                <div className="absolute top-20 left-12 w-8 h-8 bg-primary/10 rounded-full" />
              </div>
            </div>

            {/* Text Content */}
            <p className="text-muted-foreground mb-8 text-base">
              当前还未关联任何媒体账号，关联账号即可批量发布视频，快去试试吧~
            </p>

            {/* CTA Button */}
            <Button 
              size="lg" 
              className="bg-gradient-primary text-white hover:opacity-90 shadow-lg shadow-primary/30 px-12"
            >
              添加账号
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BatchPublish;
