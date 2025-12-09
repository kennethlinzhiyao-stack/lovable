import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, Eye, Heart, Share2, Users, Calendar, Download } from "lucide-react";

const DataInsights = () => {
  const metrics = [
    { label: "总播放量", value: "1.2M", change: "+23.5%", icon: Eye, color: "text-blue-500" },
    { label: "总点赞数", value: "45.8K", change: "+18.2%", icon: Heart, color: "text-red-500" },
    { label: "分享次数", value: "12.3K", change: "+31.7%", icon: Share2, color: "text-green-500" },
    { label: "新增粉丝", value: "8.9K", change: "+15.4%", icon: Users, color: "text-purple-500" }
  ];

  const topVideos = [
    { title: "巴厘岛秘境探索", views: "125K", likes: "8.2K", engagement: "6.5%", platform: "TikTok" },
    { title: "泰国美食之旅", views: "98K", likes: "6.1K", engagement: "6.2%", platform: "Instagram" },
    { title: "日本樱花季攻略", views: "87K", likes: "5.8K", engagement: "6.7%", platform: "TikTok" }
  ];

  const platformData = [
    { name: "TikTok", videos: 45, views: "680K", engagement: "6.8%", color: "bg-pink-500" },
    { name: "Instagram", videos: 32, views: "420K", engagement: "5.9%", color: "bg-purple-500" },
    { name: "YouTube", videos: 18, views: "95K", engagement: "7.2%", color: "bg-red-500" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">数据洞察</h2>
          <p className="text-muted-foreground">实时数据追踪、智能复盘分析</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            最近30天
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            导出报表
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="glass p-6 hover-lift">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary/10 flex items-center justify-center">
                <metric.icon className={`w-6 h-6 ${metric.color}`} />
              </div>
              <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                {metric.change}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
              <p className="text-3xl font-bold">{metric.value}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <Card className="glass p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-brand-primary" />
              播放量趋势
            </h3>
            <Button variant="outline" size="sm">
              查看详情
            </Button>
          </div>
          
          {/* Simple bar chart visualization */}
          <div className="h-64 flex items-end justify-between gap-2">
            {[65, 80, 55, 90, 75, 85, 95].map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-gradient-primary rounded-t-lg hover:opacity-80 transition-opacity cursor-pointer"
                  style={{ height: `${height}%` }}
                />
                <span className="text-xs text-muted-foreground">
                  {index + 14}日
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Platform Distribution */}
        <Card className="glass p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-brand-primary" />
              平台分布
            </h3>
            <Button variant="outline" size="sm">
              查看详情
            </Button>
          </div>

          <div className="space-y-4">
            {platformData.map((platform, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{platform.name}</span>
                  <span className="text-muted-foreground">{platform.views}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${platform.color} rounded-full transition-all duration-500`}
                    style={{ width: `${(parseInt(platform.views) / 680) * 100}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{platform.videos}个视频</span>
                  <span>互动率 {platform.engagement}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top Videos */}
      <Card className="glass p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">热门内容</h3>
          <Button variant="outline" size="sm">
            查看全部
          </Button>
        </div>

        <div className="space-y-3">
          {topVideos.map((video, index) => (
            <Card key={index} className="p-4 border-border/50 hover-lift">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-primary text-white font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium mb-1">{video.title}</h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {video.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      {video.likes}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {video.engagement} 互动率
                    </Badge>
                  </div>
                </div>
                <Badge variant="secondary">{video.platform}</Badge>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* AI Insights */}
      <Card className="glass p-6 bg-gradient-primary/5 border-brand-primary/20">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-2">AI智能洞察</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• 旅游类内容在TikTok平台表现最佳，建议增加发布频次</li>
              <li>• 15-30秒的短视频完播率提升23%，建议优化内容时长</li>
              <li>• 早上8-10点和晚上7-9点发布效果最好，互动率提升35%</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default DataInsights;
