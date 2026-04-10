import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import UploadZone from "@/components/UploadZone";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

type EditorState = "upload" | "preview" | "processing" | "done";

const Editor = () => {
  const [state, setState] = useState<EditorState>("upload");
  const [originalUrl, setOriginalUrl] = useState<string>("");
  const [processedUrl, setProcessedUrl] = useState<string>("");

  const handleFileSelect = useCallback((file: File) => {
    const url = URL.createObjectURL(file);
    setOriginalUrl(url);
    setState("preview");
  }, []);

  const handleRemoveBackground = useCallback(() => {
    setState("processing");
    // Simulate AI processing — replace with n8n webhook call
    setTimeout(() => {
      // For demo, use same image as "processed"
      setProcessedUrl(originalUrl);
      setState("done");
    }, 3000);
  }, [originalUrl]);

  const handleReset = useCallback(() => {
    setOriginalUrl("");
    setProcessedUrl("");
    setState("upload");
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Background Remover
          </h1>
          <p className="text-muted-foreground">Upload an image and remove its background instantly</p>
        </div>

        <AnimatePresence mode="wait">
          {state === "upload" && (
            <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <UploadZone onFileSelect={handleFileSelect} />
            </motion.div>
          )}

          {state === "preview" && (
            <motion.div key="preview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
              <div className="rounded-xl overflow-hidden shadow-card border border-border">
                <img src={originalUrl} alt="Preview" className="w-full max-h-[500px] object-contain bg-secondary/30" />
              </div>
              <div className="flex justify-center gap-4">
                <Button variant="outline" onClick={handleReset}>
                  <RotateCcw size={16} /> Change Image
                </Button>
                <Button variant="hero" size="lg" onClick={handleRemoveBackground}>
                  <Sparkles size={18} /> Remove Background
                </Button>
              </div>
            </motion.div>
          )}

          {state === "processing" && (
            <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-20">
              <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Loader2 className="text-primary-foreground animate-spin" size={32} />
              </div>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-2">Processing your image...</h2>
              <p className="text-muted-foreground">AI is working its magic. This takes a few seconds.</p>
              <div className="mt-6 h-1.5 w-48 mx-auto rounded-full bg-secondary overflow-hidden">
                <motion.div
                  className="h-full gradient-primary rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          )}

          {state === "done" && (
            <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
              <BeforeAfterSlider beforeSrc={originalUrl} afterSrc={processedUrl} />
              <div className="flex justify-center gap-4">
                <Button variant="outline" onClick={handleReset}>
                  <RotateCcw size={16} /> New Image
                </Button>
                <Button variant="hero" size="lg" asChild>
                  <a href={processedUrl} download="snapcut-result.png">
                    <Download size={18} /> Download PNG
                  </a>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Editor;

// Need Sparkles import
import { Sparkles } from "lucide-react";
