import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Scan, QrCode } from "lucide-react";
import { useState } from "react";
import { useInventoryStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";

interface BarcodeScannerProps {
  onScan?: (barcode: string) => void;
  trigger?: React.ReactNode;
}

export function BarcodeScanner({ onScan, trigger }: BarcodeScannerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const { items, incrementQuantity, findItemByBarcode } = useInventoryStore();
  const { toast } = useToast();

  const simulateScan = () => {
    setIsScanning(true);
    
    setTimeout(() => {
      // Mock barcode generation
      const mockBarcode = `890${Math.floor(Math.random() * 1000000)}`;
      
      if (onScan) {
        // Link Mode
        onScan(mockBarcode);
        setIsOpen(false);
      } else {
        // Lookup Mode
        const item = findItemByBarcode(mockBarcode) || 
                    // Fallback for demo: find a random item if no match
                    items[Math.floor(Math.random() * items.length)];
        
        if (item) {
          incrementQuantity(item.id);
          toast({
            title: "Item Scanned!",
            description: `Found ${item.name}. Quantity increased to ${item.quantity + 1}.`,
            duration: 2000,
          });
        } else {
          toast({
            title: "Unknown Barcode",
            description: `No item found for barcode ${mockBarcode}`,
            variant: "destructive",
          });
        }
        setIsOpen(false);
      }
      
      setIsScanning(false);
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="icon" className="h-10 w-10 shrink-0">
            <Scan className="h-5 w-5" />
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md p-0 border-0 bg-black text-white h-[80vh] sm:h-auto overflow-hidden flex flex-col">
        <div className="relative flex-1 flex flex-col items-center justify-center bg-zinc-900 min-h-[400px]">
          {/* Camera Viewfinder Mock */}
          <div className="absolute inset-0 opacity-20" 
               style={{ 
                 backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', 
                 backgroundSize: '20px 20px' 
               }} 
          />
          
          <div className="relative z-10 w-64 h-64 border-2 border-white/50 rounded-lg flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 border-[20px] border-black/30"></div>
            <div className="w-full h-0.5 bg-red-500/80 animate-[scan_2s_ease-in-out_infinite]" />
          </div>

          <p className="mt-8 text-zinc-400 font-mono text-sm">
            {onScan ? "Scan barcode to link" : "Scan item to count"}
          </p>

          {isScanning && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
            </div>
          )}
        </div>

        <div className="p-6 bg-zinc-900 border-t border-zinc-800 flex flex-col gap-3">
          <Button 
            className="w-full h-12 text-lg font-bold bg-white text-black hover:bg-zinc-200"
            onClick={simulateScan}
            disabled={isScanning}
          >
            {isScanning ? "Scanning..." : "Simulate Scan"}
          </Button>
          <Button 
            variant="ghost" 
            className="w-full text-zinc-400 hover:text-white hover:bg-zinc-800"
            onClick={() => setIsOpen(false)}
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
