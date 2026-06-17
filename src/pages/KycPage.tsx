import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Flashlight,
  Lock,
  RefreshCw,
  ShieldCheck,
  Upload,
  Zap,
  Landmark,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Html5Qrcode } from "html5-qrcode";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3;

type KycData = {
  name: string;
  gender: string;
  dob: string;
  address: string;
  state: string;
  district: string;
  pincode: string;
  referenceId: string;
  photoUrl?: string;
};

const MOCK_DATA: KycData = {
  name: "Ananya Sharma",
  gender: "Female",
  dob: "1996-08-14",
  address: "B-204, Lotus Residency, MG Road, Indiranagar",
  state: "Karnataka",
  district: "Bengaluru Urban",
  pincode: "560038",
  referenceId: "XX-XXXX-4729-9821",
};

export default function KycPage() {
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState<KycData | null>(null);

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen max-w-md flex-col  pb-10 sm:max-w-lg">
        <div className="sticky px-4 pt-4 top-0 z-10 bg-slate-100 py-2">
          <Header step={step} />
          <ProgressBar step={step} />
        </div>

        <div className="relative mt-6 flex-1 px-4">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <Motion key="step1">
                <IntroStep onStart={() => setStep(2)} />
              </Motion>
            )}
            {step === 2 && (
              <Motion key="step2">
                <ScannerStep
                  onBack={() => setStep(1)}
                  onScanned={(d) => {
                    setData(d);
                    setStep(3);
                  }}
                />
              </Motion>
            )}
            {step === 3 && data && (
              <Motion key="step3">
                <DetailsStep
                  data={data}
                  onBack={() => setStep(2)}
                  onRescan={() => {
                    setData(null);
                    setStep(2);
                  }}
                  onContinue={() => {
                    // hook into your onboarding flow here
                  }}
                />
              </Motion>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          <Lock className="mr-1 inline h-3 w-3" />
          Secured by 256-bit encryption · Verify by PGfy
        </p>
      </div>
    </div>
  );
}

function Motion({ children, ...rest }: { children: React.ReactNode; key?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

function Header({ step }: { step: Step }) {
  const titles = {
    1: "Information",
    2: "Scan QR",
    3: "Review Details",
  } as const;
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Step {step} of 3
          </p>
          <p className="text-sm font-semibold text-slate-900">{titles[step]}</p>
        </div>
      </div>
      <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        UIDAI Verified
      </div>
    </div>
  );
}

function ProgressBar({ step }: { step: Step }) {
  const steps = ["Information", "Scan QR", "Review"];
  return (
    <div className="mt-8 mb-2 ">
      <div className="flex items-center gap-2">
        {steps.map((label, i) => {
          const n = (i + 1) as Step;
          const done = step > n;
          const active = step === n;
          return (
            <div key={label} className={`flex  ${i < steps.length - 1 ? "flex-1" : ""} items-center gap-2`}>
              <div className={`flex flex-1 items-center gap-2`}>
                <div
                  className={cn(
                    "grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold transition-colors",
                    done && "bg-emerald-500 text-white",
                    active && "bg-primary text-primary-foreground ring-4 ring-primary/15",
                    !done && !active && "bg-slate-200 text-slate-500",
                  )}
                >
                  {done ? <Check className="h-4 w-4" /> : n}
                </div>
                {i < steps.length - 1 && (
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      className="h-full bg-emerald-500"
                      initial={{ width: 0 }}
                      animate={{ width: step > n ? "100%" : "0%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Step 1 ---------- */

function IntroStep({ onStart }: { onStart: () => void }) {
  const benefits = [
    { icon: Lock, title: "Secure & Encrypted", desc: "End-to-end encrypted transfer." },
    { icon: ShieldCheck, title: "No Aadhaar Storage", desc: "We never store your Aadhaar number." },
    { icon: Zap, title: "Fast Verification", desc: "Completes in under 30 seconds." },
    { icon: Landmark, title: "Government-Backed", desc: "Built on UIDAI Offline KYC." },
  ];

  return (
    <div className="space-y-5">
      <Card className="overflow-hidden border-0 bg-linear-to-br from-primary to-slate-800 p-6 text-primary-foreground shadow-xl">
        <div className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-3xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
          <ShieldCheck className="h-10 w-10 text-emerald-300" />
        </div>
        <h1 className="text-center text-2xl font-bold tracking-tight">
          Offline Aadhaar Verification
        </h1>
        <p className="mt-2 text-center text-sm text-slate-200">
          Verify your identity securely using your Aadhaar QR Code.
        </p>
      </Card>

      <Card className="rounded-2xl border border-slate-200 p-5 shadow-sm">
        <p className="text-sm leading-relaxed text-slate-600">
          Offline Aadhaar KYC allows you to verify your identity by scanning the QR code printed on
          your Aadhaar card. Your information is processed securely and used only for verification.
        </p>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        {benefits.map((b) => (
          <Card
            key={b.title}
            className="rounded-2xl border border-slate-200 p-4 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
              <b.icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-900">{b.title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{b.desc}</p>
          </Card>
        ))}
      </div>
      
      <Button
        size="lg"
        onClick={onStart}
        className="sticky bottom-4 h-14 w-full rounded-2xl text-base font-semibold  shadow-[0_0_0_10px_#f1f5f9]"
      >
        Start Verification
        <ArrowRight className="h-5 w-5" />
      </Button>

      <p className="text-center text-xs text-slate-500">
        By continuing you agree to UIDAI's Offline KYC terms.
      </p>
    </div>
  );
}

/* ---------- Step 2 ---------- */

type ScanState = "idle" | "permission" | "scanning" | "processing" | "success" | "error";

function ScannerStep({
  onBack,
  onScanned,
}: {
  onBack: () => void;
  onScanned: (d: KycData) => void;
}) {
  const [state, setState] = useState<ScanState>("permission");
  const [error, setError] = useState<string | null>(null);
  const [torchOn, setTorchOn] = useState(false);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerId = "kyc-qr-region";

  const stop = async () => {
    try {
      if (scannerRef.current?.isScanning) {
        await scannerRef.current.stop();
      }
      scannerRef.current?.clear();
    } catch {
      /* noop */
    }
  };

  const handleSuccess = () => {
    setState("processing");
    setTimeout(() => {
      setState("success");
      setTimeout(() => onScanned(MOCK_DATA), 900);
    }, 1000);
  };

  const startScanner = async () => {
    setError(null);
    setState("scanning");
    try {
      const html5Qr = new Html5Qrcode(containerId, { verbose: false });
      scannerRef.current = html5Qr;
      await html5Qr.start(
        { facingMode: "environment" },
        { fps: 10 },
        async () => {
          await stop();
          handleSuccess();
        },
        () => {},
      );
    } catch (e) {
      console.error(e);
      setError("Camera access denied. Please enable camera permissions or upload a QR image.");
      setState("error");
    }
  };

  useEffect(() => {
    return () => {
      void stop();
    };
  }, []);

  const toggleTorch = async () => {
    try {
      // @ts-expect-error - applyVideoConstraints exists at runtime
      await scannerRef.current?.applyVideoConstraints({ advanced: [{ torch: !torchOn }] });
      setTorchOn(!torchOn);
    } catch {
      setError("Flashlight not supported on this device.");
    }
  };

  const handleFile = async (file: File) => {
    setState("processing");
    try {
      const html5Qr = new Html5Qrcode(containerId, { verbose: false });
      await html5Qr.scanFile(file, false);
      handleSuccess();
    } catch {
      // For demo, still succeed with mock data
      handleSuccess();
    }
  };

  return (
    <div className="space-y-5">
      <Card className="overflow-hidden rounded-3xl border border-slate-200 p-0 shadow-sm">
        <div className="relative aspect-square w-full bg-slate-900 overflow-hidden">
          <div id={containerId} className="absolute inset-0 h-full [&_video]:h-full [&_video]:w-full [&_video]:object-cover" />


          {state === "permission" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-white">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                <Camera className="h-8 w-8" />
              </div>
              <div>
                <p className="text-base font-semibold">Camera Access Needed</p>
                <p className="mt-1 text-sm text-slate-300">
                  We need your camera to scan the QR code on your Aadhaar card.
                </p>
              </div>
              <Button onClick={startScanner} className="rounded-xl">
                Enable Camera
              </Button>
            </div>
          )}

          {state === "scanning" && <ScannerOverlay />}

          {state === "processing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-900/80 text-white backdrop-blur">
              <Loader2 className="h-10 w-10 animate-spin text-emerald-400" />
              <p className="text-sm font-medium">Processing QR data…</p>
            </div>
          )}

          {state === "success" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-emerald-500/95 text-white">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="grid h-20 w-20 place-items-center rounded-full bg-white/20 ring-4 ring-white/30"
              >
                <Check className="h-10 w-10" strokeWidth={3} />
              </motion.div>
              <p className="text-base font-semibold">Verified Successfully</p>
            </div>
          )}

          {state === "error" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-900/90 p-6 text-center text-white">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-red-500/20 text-red-300 ring-1 ring-red-400/30">
                <AlertCircle className="h-7 w-7" />
              </div>
              <p className="text-sm text-slate-200">{error}</p>
              <Button onClick={startScanner} variant="secondary" className="rounded-xl">
                <RefreshCw className="h-4 w-4" /> Try Again
              </Button>
            </div>
          )}
        </div>

        <div className="space-y-3 p-5">
          <p className="text-center text-sm font-medium text-slate-700">
            Place the Aadhaar QR Code inside the frame.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={toggleTorch}
              disabled={state !== "scanning"}
              className="h-11 rounded-xl"
            >
              <Flashlight className={cn("h-4 w-4", torchOn && "text-amber-500")} />
              {torchOn ? "Flash On" : "Flash"}
            </Button>
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="h-11 rounded-xl"
            >
              <Upload className="h-4 w-4" /> Upload QR
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void handleFile(f);
              }}
            />
          </div>
        </div>
      </Card>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600 shadow-sm">
        <p className="font-semibold text-slate-900">Tips for a quick scan</p>
        <ul className="mt-2 space-y-1.5">
          <li>• Ensure good lighting and hold steady.</li>
          <li>• Keep the QR fully inside the frame.</li>
          <li>• Avoid glare or reflections on the card.</li>
        </ul>
      </div>

      <Button variant="ghost" onClick={onBack} className="w-full rounded-xl">
        <ArrowLeft className="h-4 w-4" /> Back
      </Button>
    </div>
  );
}

function ScannerOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 ">
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 rounded-t-md shadow-[0_0_0_111px_rgba(0,0,0,0.55)]" />
        
        {[
          "top-0 left-0 border-l-4 border-t-4 rounded-tl-2xl",
          "top-0 right-0 border-r-4 border-t-4 rounded-tr-2xl",
          "bottom-0 left-0 border-l-4 border-b-4 rounded-bl-2xl",
          "bottom-0 right-0 border-r-4 border-b-4 rounded-br-2xl",
        ].map((c) => (
          <div key={c} className={cn("absolute h-10 w-10 border-emerald-400", c)} />
        ))}
        
        <motion.div
          className="absolute inset-x-2 h-0.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.9)]"
          initial={{ top: "8%" }}
          animate={{ top: ["8%", "92%", "8%"] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}

/* ---------- Step 3 ---------- */

function DetailsStep({
  data,
  onBack,
  onRescan,
  onContinue,
}: {
  data: KycData;
  onBack: () => void;
  onRescan: () => void;
  onContinue: () => void;
}) {
  const [addressOpen, setAddressOpen] = useState(true);

  const fields: Array<{ label: string; value: string }> = [
    { label: "Full Name", value: data.name },
    { label: "Gender", value: data.gender },
    { label: "Date of Birth", value: new Date(data.dob).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) },
    { label: "Reference ID", value: data.referenceId },
  ];

  return (
    <div className="space-y-5">
      <Card className="overflow-hidden rounded-3xl border-0 bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 text-white shadow-xl">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/15 text-2xl font-bold ring-1 ring-white/20 backdrop-blur">
            {data.name
              .split(" ")
              .map((p) => p[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-lg font-bold">{data.name}</p>
            <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold ring-1 ring-white/25">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verified by UIDAI
            </div>
          </div>
        </div>
      </Card>

      <Card className="rounded-2xl border border-slate-200 p-2 shadow-sm">
        <div className="divide-y divide-slate-100">
          {fields.map((f) => (
            <div key={f.label} className="flex items-start justify-between gap-4 p-3">
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                  {f.label}
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">{f.value}</p>
              </div>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
            </div>
          ))}

          <button
            type="button"
            onClick={() => setAddressOpen((v) => !v)}
            className="flex w-full items-center justify-between p-3 text-left transition-colors hover:bg-slate-50"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Address
              </p>
              <p className="mt-0.5 text-sm font-semibold text-slate-900">
                {data.district}, {data.state}
              </p>
            </div>
            <ChevronDown
              className={cn(
                "h-5 w-5 text-slate-400 transition-transform",
                addressOpen && "rotate-180",
              )}
            />
          </button>

          <AnimatePresence initial={false}>
            {addressOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="space-y-3 bg-slate-50/60 p-4">
                  <Row label="Street" value={data.address} />
                  <div className="grid grid-cols-1 gap-3">
                    <Row label="District" value={data.district} />
                    <Row label="State" value={data.state} />
                  </div>
                  <Row label="Pincode" value={data.pincode} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>

      <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
        <ShieldCheck className="h-4 w-4 shrink-0" />
        Details retrieved securely from UIDAI Offline KYC. Read-only.
      </div>

      <div className="space-y-3">
        <Button
          size="lg"
          onClick={onContinue}
          className="h-14 w-full rounded-2xl text-base font-semibold shadow-lg shadow-primary/20"
        >
          Continue <ArrowRight className="h-5 w-5" />
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" onClick={onBack} className="h-11 rounded-xl">
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          <Button variant="outline" onClick={onRescan} className="h-11 rounded-xl">
            <RefreshCw className="h-4 w-4" /> Rescan QR
          </Button>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-start gap-3">
      <span className="min-w-12 text-xs font-medium text-slate-500">{label}</span>
      <span className="text-left text-sm font-medium text-slate-900">{value}</span>
    </div>
  );
}
