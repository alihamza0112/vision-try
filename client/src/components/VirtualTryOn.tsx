import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, X, RotateCcw, Download, Sparkles } from "lucide-react";
import { useState } from "react";

export interface VirtualTryOnProps {
  open: boolean;
  onClose: () => void;
  productName?: string;
}

export default function VirtualTryOn({ open, onClose, productName }: VirtualTryOnProps) {
  const [isCameraActive, setIsCameraActive] = useState(false);

  const startCamera = () => {
    setIsCameraActive(true);
  };

  const capturePhoto = () => {
    console.log('Photo captured');
  };

  const retakePhoto = () => {
    setIsCameraActive(false);
  };

  const downloadPhoto = () => {
    console.log('Download photo');
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh]" data-testid="dialog-tryon">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl flex items-center gap-2" data-testid="text-tryon-title">
            <Sparkles className="h-6 w-6 text-primary" />
            Virtual Try-On {productName && `- ${productName}`}
          </DialogTitle>
          <DialogDescription>
            Try on glasses virtually using your camera and see how they look on you in real-time
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col lg:flex-row gap-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="flex-1 flex flex-col min-h-[400px]">
            <Card className="flex-1 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center overflow-hidden border-2">
              {!isCameraActive ? (
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <Camera className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl mb-3" data-testid="text-camera-prompt">
                    Enable Camera to Try On
                  </h3>
                  <p className="text-base text-muted-foreground mb-8 max-w-md mx-auto leading-relaxed" data-testid="text-camera-instruction">
                    We'll use your camera to show how these frames look on you. Your privacy is protected - nothing is saved without your permission.
                  </p>
                  <Button onClick={startCamera} size="lg" className="shadow-lg" data-testid="button-start-camera">
                    <Camera className="h-5 w-5 mr-2" />
                    Enable Camera
                  </Button>
                </div>
              ) : (
                <div className="relative w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 min-h-[400px]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-center p-8">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                        <Camera className="h-12 w-12" />
                      </div>
                      <p className="text-lg mb-2 font-semibold" data-testid="text-camera-active">Camera Preview</p>
                      <p className="text-sm text-white/70">AR try-on feature will appear here</p>
                    </div>
                  </div>
                </div>
              )}
            </Card>

            {isCameraActive && (
              <div className="flex gap-2 mt-4">
                <Button onClick={capturePhoto} className="flex-1" data-testid="button-capture">
                  <Camera className="h-4 w-4 mr-2" />
                  Capture Photo
                </Button>
                <Button onClick={retakePhoto} variant="outline" data-testid="button-retake">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Retake
                </Button>
                <Button onClick={downloadPhoto} variant="outline" data-testid="button-download">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            )}
          </div>

          <div className="lg:w-72">
            <h3 className="font-heading font-bold text-base mb-4" data-testid="text-similar-frames">
              Similar Frames You Might Like
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
              {[1, 2, 3, 4].map(i => (
                <Card key={i} className="p-4 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer border-2 hover:border-primary/20" data-testid={`card-similar-${i}`}>
                  <div className="aspect-square bg-gradient-to-br from-muted to-muted/50 rounded-lg mb-3" />
                  <p className="font-heading font-semibold text-sm mb-1" data-testid={`text-similar-name-${i}`}>
                    Frame Style {i}
                  </p>
                  <p className="font-heading font-bold text-base text-primary" data-testid={`text-similar-price-${i}`}>
                    ${(149.99 + i * 10).toFixed(2)}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
