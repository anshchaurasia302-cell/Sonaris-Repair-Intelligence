import React, { useState, useRef } from 'react';
import { Smartphone, Laptop, Wind, Refrigerator, Disc, Bike, ArrowLeft, ArrowRight, Upload, Trash2, Mic, Video, Image, FileText, CheckCircle, AlertOctagon, Sparkles } from 'lucide-react';
import { DeviceCategory, DiagnosisRequest, DiagnosisMediaItem } from '../types';

interface DiagnosisFormProps {
  initialCategory?: DeviceCategory | null;
  onSubmit: (data: DiagnosisRequest) => void;
  onCancel: () => void;
}

export default function DiagnosisForm({ initialCategory, onSubmit, onCancel }: DiagnosisFormProps) {
  const [step, setStep] = useState(initialCategory ? 2 : 1);
  const [category, setCategory] = useState<DeviceCategory | null>(initialCategory || null);
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [description, setDescription] = useState('');
  const [media, setMedia] = useState<DiagnosisMediaItem[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    { id: 'Smartphone' as DeviceCategory, icon: Smartphone, label: 'Smartphone', brands: ['Apple', 'Samsung', 'OnePlus', 'Google Pixel', 'Xiaomi', 'Oppo', 'Vivo'] },
    { id: 'Laptop' as DeviceCategory, icon: Laptop, label: 'Laptop', brands: ['Apple MacBook', 'Dell', 'HP', 'Lenovo', 'Asus', 'Acer', 'MSI'] },
    { id: 'Air Conditioner' as DeviceCategory, icon: Wind, label: 'Air Conditioner', brands: ['Daikin', 'Voltas', 'Blue Star', 'LG', 'Hitachi', 'Samsung', 'Carrier'] },
    { id: 'Refrigerator' as DeviceCategory, icon: Refrigerator, label: 'Refrigerator', brands: ['Whirlpool', 'LG', 'Samsung', 'Haier', 'Godrej', 'Bosch', 'Panasonic'] },
    { id: 'Washing Machine' as DeviceCategory, icon: Disc, label: 'Washing Machine', brands: ['IFB', 'LG', 'Samsung', 'Whirlpool', 'Bosch', 'Haier', 'Panasonic'] },
    { id: 'Motorcycle' as DeviceCategory, icon: Bike, label: 'Motorcycle', brands: ['Hero', 'Honda', 'TVS', 'Bajaj Auto', 'Royal Enfield', 'Yamaha', 'Suzuki', 'KTM'] },
  ];

  const selectedCategoryInfo = categories.find(c => c.id === category);

  // File drag-and-drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFiles = (files: FileList) => {
    Array.from(files).forEach((file) => {
      let fileType: 'photo' | 'video' | 'audio' | 'screenshot' = 'photo';
      if (file.type.startsWith('image/')) {
        fileType = file.name.toLowerCase().includes('screenshot') ? 'screenshot' : 'photo';
      } else if (file.type.startsWith('video/')) {
        fileType = 'video';
      } else if (file.type.startsWith('audio/')) {
        fileType = 'audio';
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const item: DiagnosisMediaItem = {
          id: Math.random().toString(36).substring(2, 9),
          name: file.name,
          type: fileType,
          dataUrl: e.target?.result as string
        };
        setMedia((prev) => [...prev, item]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFiles(e.target.files);
    }
  };

  const removeMedia = (id: string) => {
    setMedia(media.filter((m) => m.id !== id));
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleNext = () => {
    if (step === 1 && !category) return;
    if (step === 2 && !brand.trim()) return;
    if (step === 3 && !model.trim()) return;
    if (step === 4 && !description.trim()) return;
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleFinish = () => {
    if (!category) return;
    onSubmit({
      category,
      brand,
      model,
      description,
      media
    });
  };

  // Helper placeholder based on category
  const getPlaceholderExample = () => {
    switch (category) {
      case 'Smartphone':
        return 'e.g. My phone screen flickers with green lines when battery is under 20% or it gets very hot.';
      case 'Laptop':
        return 'e.g. My laptop shuts down completely after 15 minutes of use, especially when running intensive tasks.';
      case 'Air Conditioner':
        return 'e.g. The AC blows air but it does not cool the room, and there is a clicking sound coming from the outdoor unit.';
      case 'Refrigerator':
        return 'e.g. The freezer compiles massive ice glaciers, but the bottom fresh compartment is entirely warm.';
      case 'Washing Machine':
        return 'e.g. During the high-speed spin cycle, the drum shakes violently and makes loud banging noises.';
      case 'Motorcycle':
        return 'e.g. The bike struggles to start in the morning, requires 15 kicks, and jerks during acceleration.';
      default:
        return 'e.g. Describe the symptoms, noises, heat, and conditions when the problem happens.';
    }
  };

  return (
    <div id="diagnosis-form-wizard" className="max-w-3xl mx-auto bg-white/95 rounded-3xl border border-brand-secondary/40 shadow-xl p-6 sm:p-10 relative">
      <div className="absolute top-0 right-1/4 w-40 h-40 bg-brand-secondary/20 rounded-full blur-2xl pointer-events-none" />
      
      {/* Tracker header */}
      <div className="flex justify-between items-center mb-8 border-b border-brand-secondary/30 pb-5">
        <div>
          <h3 className="text-xl font-display font-semibold text-brand-text">
            SONARIS Neural Profiler
          </h3>
          <p className="text-xs font-mono text-brand-primary uppercase tracking-widest mt-0.5">
            Step {step} of 6 : {step === 1 ? 'Category Selection' : step === 2 ? 'Brand Specification' : step === 3 ? 'Model Query' : step === 4 ? 'Acoustic / Visual Description' : step === 5 ? 'Media Upload Option' : 'Diagnostic Affirmation'}
          </p>
        </div>
        <button
          onClick={onCancel}
          className="text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-brand-secondary text-brand-text hover:bg-brand-bg transition-all hover:scale-105"
        >
          Exit Scan
        </button>
      </div>

      {/* Progress Bar indicator */}
      <div className="w-full h-1.5 bg-brand-bg rounded-full mb-10 overflow-hidden">
        <div 
          className="h-full bg-brand-primary transition-all duration-300"
          style={{ width: `${(step / 6) * 100}%` }}
        />
      </div>

      {/* STEP 1: SELECT DEVICE CATEGORY */}
      {step === 1 && (
        <div id="step-1-container" className="space-y-6">
          <div className="space-y-1">
            <h4 className="text-lg font-display font-semibold text-brand-text">What device are we diagnosing today?</h4>
            <p className="text-sm text-brand-text/80">Select one from the supported categories below to connect the specific telemetry model.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
            {categories.map((c) => {
              const Icon = c.icon;
              return (
                <button
                  key={c.id}
                  id={`btn-select-${c.id.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => {
                    setCategory(c.id);
                    setStep(2);
                  }}
                  className={`p-6 rounded-2xl border text-center transition-all duration-200 cursor-pointer flex flex-col items-center justify-center space-y-3 group ${
                    category === c.id
                      ? 'border-brand-primary bg-brand-primary/10 text-brand-primary shadow-sm shadow-brand-primary/10 scale-102'
                      : 'border-brand-secondary/40 bg-white hover:border-brand-primary/50'
                  }`}
                >
                  <div className={`p-3.5 rounded-xl transition-all ${category === c.id ? 'bg-brand-primary text-brand-bg' : 'bg-brand-bg text-brand-text group-hover:scale-110'}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-sans font-bold text-brand-text">
                    {c.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2: SELECT BRAND */}
      {step === 2 && (
        <div id="step-2-container" className="space-y-6">
          <div className="space-y-1">
            <h4 className="text-lg font-display font-semibold text-brand-text">Specify the Brand of your {category}</h4>
            <p className="text-sm text-brand-text/80">Choose from popular brands or enter yours manually below.</p>
          </div>
          
          {/* Quick choices */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {selectedCategoryInfo?.brands.map((b) => (
              <button
                key={b}
                onClick={() => {
                  setBrand(b);
                  setStep(3);
                }}
                className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                  brand === b
                    ? 'border-brand-primary bg-brand-primary/15 text-brand-primary'
                    : 'border-brand-secondary/35 bg-white hover:border-brand-secondary'
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          <div className="flex items-center my-4">
            <div className="flex-grow border-t border-brand-secondary/30"></div>
            <span className="px-4 text-xs font-mono text-brand-text/50 uppercase">Or specify other</span>
            <div className="flex-grow border-t border-brand-secondary/30"></div>
          </div>

          {/* Custom Input */}
          <div className="space-y-2">
            <label className="block text-xs font-mono font-bold text-brand-text uppercase tracking-wider">Custom Brand Name</label>
            <input
              type="text"
              id="input-brand"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="e.g. OnePlus, Godrej, TVS"
              className="w-full px-4 py-3 rounded-xl border border-brand-secondary/45 bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/40 focus:border-brand-primary"
            />
          </div>

          {/* Flow Controls */}
          <div className="flex justify-between items-center pt-6 border-t border-brand-secondary/30">
            <button
              onClick={handleBack}
              className="px-5 py-3 rounded-xl border border-brand-secondary/40 hover:bg-brand-bg transition-colors flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              id="btn-brand-next"
              disabled={!brand.trim()}
              onClick={handleNext}
              className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center space-x-2 ${
                brand.trim() 
                  ? 'bg-brand-primary text-brand-bg shadow-md shadow-brand-primary/20 hover:scale-[1.02]' 
                  : 'bg-brand-secondary/50 text-brand-text/55 cursor-not-allowed'
              }`}
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

      {/* STEP 3: MODEL NUMBER */}
      {step === 3 && (
        <div id="step-3-container" className="space-y-6">
          <div className="space-y-1">
            <h4 className="text-lg font-display font-semibold text-brand-text">Enter the Model Number / Name</h4>
            <p className="text-sm text-brand-text/80 mb-4">Entering the specific model helps pinpoint structural recalls, component prices, and physical guides.</p>
          </div>

          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="block text-xs font-mono font-bold text-brand-text uppercase tracking-wider">Model Name / Number</label>
              <input
                type="text"
                id="input-model"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. iPhone 13 Pro, Gixxer 155cc, Whirlpool NeoDF2"
                className="w-full px-4 py-3 rounded-xl border border-brand-secondary/45 bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/40 focus:border-brand-primary"
              />
            </div>
            
            <div className="p-4 rounded-2xl bg-brand-bg border border-brand-secondary/40 flex items-start space-x-3 text-xs text-brand-text/90 leading-relaxed">
              <AlertOctagon className="w-4 h-4 text-brand-primary shrink-0 mt-0.5 animate-pulse" />
              <div>
                <span className="font-semibold text-brand-primary">Tips:</span> Look for labels on the rear glass of phones, inside refrigerator walls, or on the compliance card at the rear of your motorcycle, washing machine, or AC unit. If you do not know the model, you can type "unknown" or general name (e.g. "5 star split AC").
              </div>
            </div>
          </div>

          {/* Flow Controls */}
          <div className="flex justify-between items-center pt-6 border-t border-brand-secondary/30">
            <button
              onClick={handleBack}
              className="px-5 py-3 rounded-xl border border-brand-secondary/40 hover:bg-brand-bg transition-colors flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              id="btn-model-next"
              disabled={!model.trim()}
              onClick={handleNext}
              className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center space-x-2 ${
                model.trim() 
                  ? 'bg-brand-primary text-brand-bg shadow-md shadow-brand-primary/20 hover:scale-[1.02]' 
                  : 'bg-brand-secondary/50 text-brand-text/55 cursor-not-allowed'
              }`}
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

      {/* STEP 4: ISSUE DESCRIPTION */}
      {step === 4 && (
        <div id="step-4-container" className="space-y-6">
          <div className="space-y-1">
            <h4 className="text-lg font-display font-semibold text-brand-text">Describe the exact problem with your device</h4>
            <p className="text-sm text-brand-text/80">Our AI uses advanced linguistic processing to read physical symptoms like heat cycles, noises, failure sequences, or start failures.</p>
          </div>

          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-mono font-bold text-brand-text uppercase tracking-wider">Symptoms / Issue Description</label>
                <span className="text-[10px] font-mono text-brand-text/60">{description.length} characters</span>
              </div>
              <textarea
                id="textarea-description"
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={getPlaceholderExample()}
                className="w-full px-4 py-3 rounded-xl border border-brand-secondary/45 bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/40 focus:border-brand-primary text-sm leading-relaxed"
              />
            </div>
            
            {/* Quick Helper presets for speed */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-semibold text-brand-text/60 block uppercase tracking-wider">Quick Fill Presets:</span>
              <div className="flex flex-wrap gap-2">
                {category === 'Smartphone' && (
                  <>
                    <button onClick={() => setDescription('Battery drains rapidly and charges slowly. Phone switches off suddenly under 25%.')} className="px-3 py-1.5 text-xs rounded-lg bg-brand-bg border border-brand-secondary/30 hover:border-brand-primary text-brand-text font-medium cursor-pointer">Battery Sudden Drain</button>
                    <button onClick={() => setDescription('Screen touch became completely unresponsive on the bottom block after a minor fall.')} className="px-3 py-1.5 text-xs rounded-lg bg-brand-bg border border-brand-secondary/30 hover:border-brand-primary text-brand-text font-medium cursor-pointer">Grid Touch Fail</button>
                  </>
                )}
                {category === 'Laptop' && (
                  <>
                    <button onClick={() => setDescription('Loud whirring fan noises. The laptop becomes hot and shut downs after 15 minutes of use.')} className="px-3 py-1.5 text-xs rounded-lg bg-brand-bg border border-brand-secondary/30 hover:border-brand-primary text-brand-text font-medium cursor-pointer">Thermal Shutdown</button>
                    <button onClick={() => setDescription('The laptop works on power adapter, but battery icon says "plugged in, not charging" and turns off when cord is pulled.')} className="px-3 py-1.5 text-xs rounded-lg bg-brand-bg border border-brand-secondary/30 hover:border-brand-primary text-brand-text font-medium cursor-pointer">Logic Charge Fault</button>
                  </>
                )}
                {category === 'Air Conditioner' && (
                  <>
                    <button onClick={() => setDescription('The indoor unit blowers operate fine but it blows room-temperature air. The outdoor unit compressor struggles to start and clicks.')} className="px-3 py-1.5 text-xs rounded-lg bg-brand-bg border border-brand-secondary/30 hover:border-brand-primary text-brand-text font-medium cursor-pointer">Compressor Clicks / No Cool</button>
                  </>
                )}
                {category === 'Refrigerator' && (
                  <>
                    <button onClick={() => setDescription('The freezer compiles severe solid ice slabs but the lower vegetable and water sections are entirely warm.')} className="px-3 py-1.5 text-xs rounded-lg bg-brand-bg border border-brand-secondary/30 hover:border-brand-primary text-brand-text font-medium cursor-pointer">Icing / No Cold Blower</button>
                  </>
                )}
                {category === 'Washing Machine' && (
                  <>
                    <button onClick={() => setDescription('During the high speed centrifuge phase, there is an incredibly loud metal rattling noise and the tub shakes wildly.')} className="px-3 py-1.5 text-xs rounded-lg bg-brand-bg border border-brand-secondary/30 hover:border-brand-primary text-brand-text font-medium cursor-pointer">Centrifugal Tub Shudder</button>
                  </>
                )}
                {category === 'Motorcycle' && (
                  <>
                    <button onClick={() => setDescription('The motorcycle is extremely hard to kickstart in the morning, requires choke pulling, and stalls when idling.')} className="px-3 py-1.5 text-xs rounded-lg bg-brand-bg border border-brand-secondary/30 hover:border-brand-primary text-brand-text font-medium cursor-pointer">Difficult Ignition Cold Start</button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Flow Controls */}
          <div className="flex justify-between items-center pt-6 border-t border-brand-secondary/30">
            <button
              onClick={handleBack}
              className="px-5 py-3 rounded-xl border border-brand-secondary/40 hover:bg-brand-bg transition-colors flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              id="btn-description-next"
              disabled={!description.trim() || description.trim().length < 8}
              onClick={handleNext}
              className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center space-x-2 ${
                description.trim() && description.trim().length >= 8
                  ? 'bg-brand-primary text-brand-bg shadow-md shadow-brand-primary/20 hover:scale-[1.02]' 
                  : 'bg-brand-secondary/50 text-brand-text/55 cursor-not-allowed'
              }`}
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

      {/* STEP 5: OPTIONAL MEDIA UPLOADS */}
      {step === 5 && (
        <div id="step-5-container" className="space-y-6">
          <div className="space-y-1">
            <h4 className="text-lg font-display font-semibold text-brand-text">Verify holding visual context (Optional)</h4>
            <p className="text-sm text-brand-text/80 mb-4">Adding photos, video, audio recordings (for motor noises), or screenshots can significantly enhance diagnostic confidence.</p>
          </div>

          {/* Drag & Drop File Upload Panel */}
          <div 
            id="drag-drop-zone"
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={triggerFileSelect}
            className={`cursor-pointer group flex flex-col items-center justify-center border-2 border-dashed p-8 rounded-2xl transition-all ${
              dragActive 
                ? 'border-brand-primary bg-brand-primary/5 scale-99' 
                : 'border-brand-secondary hover:border-brand-primary bg-brand-bg/30 hover:bg-brand-primary/5'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              id="file-input"
              multiple
              className="hidden"
            />
            
            <div className="p-3 bg-white border border-brand-secondary/40 rounded-xl group-hover:scale-110 transition-transform">
              <Upload className="w-6 h-6 text-brand-primary" />
            </div>

            <p className="text-sm font-semibold text-brand-text mt-4">
              Drag & drop files here, or <span className="text-brand-primary">browse files</span>
            </p>
            <p className="text-xs text-brand-text/70 mt-1">
              Supports Photos, Videos, Audio Recordings, or Troubleshooting Screenshots
            </p>
            <div className="flex items-center space-x-4 mt-4 text-[10px] font-mono text-brand-text/60">
              <div className="flex items-center space-x-1"><Image className="w-3.5 h-3.5" /><span>JPEG/PNG</span></div>
              <div className="flex items-center space-x-1"><Video className="w-3.5 h-3.5" /><span>MP4/MOV</span></div>
              <div className="flex items-center space-x-1"><Mic className="w-3.5 h-3.5" /><span>MP3/WAV</span></div>
            </div>
          </div>

          {/* Media Items List */}
          {media.length > 0 && (
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-brand-text/60 block uppercase tracking-wider">Uploaded Support Materials ({media.length})</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {media.map((m) => (
                  <div key={m.id} className="flex items-center justify-between p-3 rounded-xl border border-brand-secondary bg-white/70">
                    <div className="flex items-center space-x-2.5 truncate max-w-[85%]">
                      {m.type === 'photo' && <Image className="w-4.5 h-4.5 text-brand-primary" />}
                      {m.type === 'video' && <Video className="w-4.5 h-4.5 text-indigo-500" />}
                      {m.type === 'audio' && <Mic className="w-4.5 h-4.5 text-rose-500" />}
                      {m.type === 'screenshot' && <FileText className="w-4.5 h-4.5 text-emerald-500" />}
                      <span className="text-xs font-medium text-brand-text truncate">{m.name}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeMedia(m.id);
                      }}
                      className="p-1.5 rounded-lg text-brand-text/60 hover:text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Flow Controls */}
          <div className="flex justify-between items-center pt-6 border-t border-brand-secondary/30">
            <button
              onClick={handleBack}
              className="px-5 py-3 rounded-xl border border-brand-secondary/40 hover:bg-brand-bg transition-colors flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              id="btn-media-next"
              onClick={handleNext}
              className="px-6 py-3 rounded-xl font-bold bg-brand-primary text-brand-bg shadow-md shadow-brand-primary/20 hover:scale-[1.02] transition-all flex items-center space-x-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

      {/* STEP 6: AFFIRMATION & TRIGGER ANALYSIS */}
      {step === 6 && (
        <div id="step-6-container" className="space-y-6">
          <div className="space-y-1">
            <h4 className="text-lg font-display font-semibold text-brand-text">Neural Diagnostics Certification</h4>
            <p className="text-sm text-brand-text/80 mb-4">You have specified all necessary telemetry points. Please review before kicking off AI analysis.</p>
          </div>

          <div className="p-6 rounded-2xl bg-brand-secondary/20 border border-brand-secondary border-dashed space-y-4">
            <div className="grid grid-cols-2 gap-4 text-xs font-sans leading-relaxed">
              <div>
                <span className="font-semibold text-brand-text/60 block font-mono uppercase text-[10px]">Device Category</span>
                <span className="font-bold text-brand-text text-sm">{category}</span>
              </div>
              <div>
                <span className="font-semibold text-brand-text/60 block font-mono uppercase text-[10px]">Brand / Model</span>
                <span className="font-bold text-brand-text text-sm">{brand} — {model}</span>
              </div>
            </div>

            <div className="border-t border-brand-secondary/40 pt-3">
              <span className="font-semibold text-brand-text/60 block font-mono uppercase text-[10px] mb-1">USER SYMPTOM DESCRIPTION</span>
              <p className="text-xs text-brand-text leading-relaxed font-sans italic bg-white/40 p-3 rounded-xl">
                "{description}"
              </p>
            </div>

            {media.length > 0 && (
              <div className="border-t border-brand-secondary/40 pt-3">
                <span className="font-semibold text-brand-text/60 block font-mono uppercase text-[10px] mb-1">ATTACHED DIAGNOSTIC EVIDENCE</span>
                <div className="flex flex-wrap gap-2 pt-1">
                  {media.map((m) => (
                    <span key={m.id} className="text-[10px] bg-white border border-brand-secondary/50 rounded-lg px-2 py-1 font-semibold text-brand-text">
                      {m.name} ({m.type})
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-800 leading-relaxed flex items-start space-x-3">
            <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">SONARIS Guarantee:</span> Your diagnostic information remains confidential. AI Mechanic cross-references this description across 14,000+ active device recall bulletins, repair forum threads, and technician invoice catalogs.
            </div>
          </div>

          {/* Flow Controls */}
          <div className="flex justify-between items-center pt-6 border-t border-brand-secondary/30">
            <button
              onClick={handleBack}
              className="px-5 py-3 rounded-xl border border-brand-secondary/40 hover:bg-brand-bg transition-colors flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            
            <button
              id="btn-analyze-problem"
              onClick={handleFinish}
              className="px-8 py-4 rounded-xl font-bold bg-brand-primary text-brand-bg shadow-lg shadow-brand-primary/30 hover:scale-[1.03] active:scale-98 transition-all"
            >
              Analyze Problem
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
