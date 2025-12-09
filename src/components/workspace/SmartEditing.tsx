import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, Video, Scissors, Download, Play, Grid3x3, FileVideo } from "lucide-react";

const SmartEditing = () => {
  const templates = [
    { id: 1, name: "旅游Vlog模板", duration: "15s", clips: 8, thumbnail: "🏖️" },
    { id: 2, name: "产品展示模板", duration: "30s", clips: 12, thumbnail: "📱" },
    { id: 3, name: "美食探店模板", duration: "20s", clips: 10, thumbnail: "🍜" }
  ];

  const recentVideos = [
    { id: 1, name: "巴厘岛度假_v1.mp4", size: "14.96 MB", duration: "0:15" },
    { id: 2, name: "产品介绍_v2.mp4", size: "8.45 MB", duration: "0:30" },
    { id: 3, name: "美食探店_v1.mp4", size: "11.57 MB", duration: "0:20" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2">智能剪辑</h2>
        <p className="text-muted-foreground">批量混剪、模板管理、快速成片</p>
      </div>

      {/* Upload Area */}
      <Card className="glass p-8 border-2 border-dashed border-border/50 hover:border-brand-primary/50 transition-colors cursor-pointer group">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 rounded-2xl bg-gradient-primary/10 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform">
            <Upload className="w-10 h-10 text-brand-primary" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">上传素材</h3>
            <p className="text-muted-foreground">
              支持视频、图片、音频等多种格式，批量上传更高效
            </p>
          </div>
          <div className="flex items-center justify-center gap-4">
            <Button className="bg-gradient-primary text-white">
              选择文件
            </Button>
            <Button variant="outline">
              从素材库选择
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Templates */}
        <Card className="glass p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Grid3x3 className="w-5 h-5 text-brand-primary" />
              视频模板
            </h3>
            <Button variant="outline" size="sm">
              <Upload className="w-4 h-4 mr-2" />
              新建模板
            </Button>
          </div>

          <div className="space-y-3">
            {templates.map((template) => (
              <Card key={template.id} className="p-4 hover-lift cursor-pointer border-border/50 group">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-primary/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                    {template.thumbnail}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold mb-1">{template.name}</h4>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Video className="w-3 h-3" />
                        {template.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Scissors className="w-3 h-3" />
                        {template.clips}个片段
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Card>

        {/* Recent Videos */}
        <Card className="glass p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <FileVideo className="w-5 h-5 text-brand-primary" />
              最近生成
            </h3>
            <Button variant="outline" size="sm">
              查看全部
            </Button>
          </div>

          <div className="space-y-3">
            {recentVideos.map((video) => (
              <Card key={video.id} className="p-4 hover-lift border-border/50 group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Video className="w-6 h-6 text-brand-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{video.name}</h4>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{video.size}</span>
                        <span>•</span>
                        <span>{video.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon">
                      <Play className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: Scissors, title: "批量剪辑", desc: "一键生成多个版本" },
          { icon: Grid3x3, title: "素材裂变", desc: "自动排列组合" },
          { icon: Download, title: "批量导出", desc: "快速下载成片" }
        ].map((action, index) => (
          <Card key={index} className="glass p-4 hover-lift cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <action.icon className="w-6 h-6 text-brand-primary" />
              </div>
              <div>
                <h4 className="font-bold">{action.title}</h4>
                <p className="text-xs text-muted-foreground">{action.desc}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SmartEditing;
