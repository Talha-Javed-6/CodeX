// // "use client";

// // import { Cpu, Zap, HardDrive, Server, Activity, Database, MemoryStick, Gauge } from 'lucide-react';
// // import { useState } from 'react';

// // export default function Resources() {
// //   const [activeTab, setActiveTab] = useState('cpu');

// //   const cpuSpecs = {
// //     model: "Intel Core i7-8700",
// //     cores: "6 Cores / 12 Threads",
// //     baseFreq: "3.20 GHz",
// //     maxFreq: "4.60 GHz",
// //     cache: "12 MB L3 Cache",
// //     architecture: "x86_64",
// //     os: "Ubuntu 22.04.5 LTS",
// //     ram: "7.5 GB DDR4",
// //     storage: "931.5 GB SSD",
// //     virtualization: "VT-x Enabled",
// //     quantity: "3 Units"
// //   };

// //   const gpuSpecs = {
// //     model: "NVIDIA GeForce RTX 3050 OEM",
// //     architecture: "NVIDIA Ampere",
// //     vram: "8 GB GDDR6",
// //     cudaCores: "2304 CUDA Cores",
// //     rtCores: "18 RT Cores (2nd Gen)",
// //     tensorCores: "72 Tensor Cores (3rd Gen)",
// //     baseFreq: "1.55 GHz",
// //     boostFreq: "1.78 GHz",
// //     tdp: "120W",
// //     driver: "580.95.05",
// //     cudaVersion: "13.0",
// //     features: "Ray Tracing, DLSS, AI Acceleration",
// //     quantity: "8 Units"
// //   };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      
// //       {/* Hero Section */}
// //       <section className="relative pt-32 pb-20 overflow-hidden">
// //         <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 opacity-50"></div>
        
// //         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
// //           <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-100 to-purple-100 px-4 py-2 rounded-full mb-6 border border-indigo-200">
// //             <Server className="w-4 h-4 text-indigo-600" />
// //             <span className="text-sm font-semibold text-indigo-700">Computing Resources</span>
// //           </div>
          
// //           <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
// //             <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
// //               Our Infrastructure
// //             </span>
// //           </h1>
          
// //           <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
// //             State-of-the-art computing infrastructure designed for machine learning, 
// //             data science, and high-performance computing workloads.
// //           </p>

// //           {/* Stats Cards */}
// //           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
// //             <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
// //               <Cpu className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
// //               <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
// //                 3
// //               </div>
// //               <div className="text-gray-600 font-semibold">CPU Nodes</div>
// //             </div>
            
// //             <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
// //               <Zap className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
// //               <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-2">
// //                 8
// //               </div>
// //               <div className="text-gray-600 font-semibold">GPU Nodes</div>
// //             </div>
            
// //             <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
// //               <Activity className="w-12 h-12 text-purple-600 mx-auto mb-4" />
// //               <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-fuchsia-600 bg-clip-text text-transparent mb-2">
// //                 24/7
// //               </div>
// //               <div className="text-gray-600 font-semibold">Availability</div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Tab Navigation */}
// //       <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
// //         <div className="flex justify-center space-x-4">
// //           <button
// //             onClick={() => setActiveTab('cpu')}
// //             className={`px-8 py-4 rounded-xl font-bold transition-all duration-300 ${
// //               activeTab === 'cpu'
// //                 ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg scale-105'
// //                 : 'bg-white text-gray-600 hover:bg-gray-50 border-2 border-gray-200'
// //             }`}
// //           >
// //             <div className="flex items-center space-x-2">
// //               <Cpu className="w-5 h-5" />
// //               <span>CPU Specifications</span>
// //             </div>
// //           </button>
          
// //           <button
// //             onClick={() => setActiveTab('gpu')}
// //             className={`px-8 py-4 rounded-xl font-bold transition-all duration-300 ${
// //               activeTab === 'gpu'
// //                 ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg scale-105'
// //                 : 'bg-white text-gray-600 hover:bg-gray-50 border-2 border-gray-200'
// //             }`}
// //           >
// //             <div className="flex items-center space-x-2">
// //               <Zap className="w-5 h-5" />
// //               <span>GPU Specifications</span>
// //             </div>
// //           </button>
// //         </div>
// //       </section>

// //       {/* CPU Specifications Table */}
// //       {activeTab === 'cpu' && (
// //         <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 animate-fadeIn">
// //           <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            
// //             {/* Table Header */}
// //             <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-6">
// //               <div className="flex items-center space-x-3">
// //                 <Cpu className="w-8 h-8 text-white" />
// //                 <h2 className="text-3xl font-bold text-white">
// //                   Intel Core i7-8700 CPU Cluster
// //                 </h2>
// //               </div>
// //               <p className="text-emerald-50 mt-2">Professional-grade processors for intensive computational tasks</p>
// //             </div>

// //             {/* Specifications Grid */}
// //             <div className="p-8">
// //               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
// //                 {/* Processor Info */}
// //                 <div className="group bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-200 hover:border-emerald-400 transition-all duration-300 hover:shadow-lg">
// //                   <div className="flex items-center space-x-3 mb-4">
// //                     <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
// //                       <Cpu className="w-6 h-6 text-white" />
// //                     </div>
// //                     <h3 className="text-xl font-bold text-gray-800">Processor</h3>
// //                   </div>
// //                   <div className="space-y-2 text-gray-700">
// //                     <p><span className="font-semibold">Model:</span> {cpuSpecs.model}</p>
// //                     <p><span className="font-semibold">Cores/Threads:</span> {cpuSpecs.cores}</p>
// //                     <p><span className="font-semibold">Architecture:</span> {cpuSpecs.architecture}</p>
// //                   </div>
// //                 </div>

// //                 {/* Clock Speed */}
// //                 <div className="group bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-lg">
// //                   <div className="flex items-center space-x-3 mb-4">
// //                     <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
// //                       <Gauge className="w-6 h-6 text-white" />
// //                     </div>
// //                     <h3 className="text-xl font-bold text-gray-800">Clock Speed</h3>
// //                   </div>
// //                   <div className="space-y-2 text-gray-700">
// //                     <p><span className="font-semibold">Base Frequency:</span> {cpuSpecs.baseFreq}</p>
// //                     <p><span className="font-semibold">Max Frequency:</span> {cpuSpecs.maxFreq}</p>
// //                     <p><span className="font-semibold">Cache:</span> {cpuSpecs.cache}</p>
// //                   </div>
// //                 </div>

// //                 {/* Memory & Storage */}
// //                 <div className="group bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-2xl p-6 border-2 border-purple-200 hover:border-purple-400 transition-all duration-300 hover:shadow-lg">
// //                   <div className="flex items-center space-x-3 mb-4">
// //                     <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
// //                       <MemoryStick className="w-6 h-6 text-white" />
// //                     </div>
// //                     <h3 className="text-xl font-bold text-gray-800">Memory & Storage</h3>
// //                   </div>
// //                   <div className="space-y-2 text-gray-700">
// //                     <p><span className="font-semibold">RAM:</span> {cpuSpecs.ram}</p>
// //                     <p><span className="font-semibold">Storage:</span> {cpuSpecs.storage}</p>
// //                     <p><span className="font-semibold">Swap:</span> 2.0 GB</p>
// //                   </div>
// //                 </div>

// //                 {/* System Info */}
// //                 <div className="group bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-6 border-2 border-indigo-200 hover:border-indigo-400 transition-all duration-300 hover:shadow-lg">
// //                   <div className="flex items-center space-x-3 mb-4">
// //                     <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center">
// //                       <Server className="w-6 h-6 text-white" />
// //                     </div>
// //                     <h3 className="text-xl font-bold text-gray-800">System</h3>
// //                   </div>
// //                   <div className="space-y-2 text-gray-700">
// //                     <p><span className="font-semibold">OS:</span> {cpuSpecs.os}</p>
// //                     <p><span className="font-semibold">Kernel:</span> Linux 6.8.0</p>
// //                     <p><span className="font-semibold">Virtualization:</span> {cpuSpecs.virtualization}</p>
// //                   </div>
// //                 </div>

// //               </div>

// //               {/* Availability Banner */}
// //               <div className="mt-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-center">
// //                 <div className="text-white">
// //                   <p className="text-2xl font-bold mb-2">Available Units: {cpuSpecs.quantity}</p>
// //                   <p className="text-emerald-50">All nodes are ready for high-performance computing tasks</p>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </section>
// //       )}

// //       {/* GPU Specifications Table */}
// //       {activeTab === 'gpu' && (
// //         <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 animate-fadeIn">
// //           <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            
// //             {/* Table Header */}
// //             <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-8 py-6">
// //               <div className="flex items-center space-x-3">
// //                 <Zap className="w-8 h-8 text-white" />
// //                 <h2 className="text-3xl font-bold text-white">
// //                   NVIDIA GeForce RTX 3050 OEM GPU Cluster
// //                 </h2>
// //               </div>
// //               <p className="text-indigo-50 mt-2">Ampere architecture with Ray Tracing & AI acceleration</p>
// //             </div>

// //             {/* GPU Image Placeholder */}
// //             <div className="p-8 bg-gradient-to-br from-indigo-50 to-purple-50">
// //               <div className="bg-white rounded-2xl p-8 border-2 border-indigo-200 text-center">
// //                 <div className="w-full h-64 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center mb-4">
// //                   <div className="text-center">
// //                     <Zap className="w-20 h-20 text-indigo-600 mx-auto mb-4" />
// //                     <p className="text-gray-600 font-semibold">GPU_IMAGE_NAME.png</p>
// //                     <p className="text-sm text-gray-500 mt-2">Place your RTX 3050 image here</p>
// //                   </div>
// //                 </div>
// //                 <p className="text-gray-700 italic">NVIDIA GeForce RTX 3050 with Ampere Architecture</p>
// //               </div>
// //             </div>

// //             {/* Specifications Grid */}
// //             <div className="p-8">
// //               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
// //                 {/* GPU Core */}
// //                 <div className="group bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-6 border-2 border-indigo-200 hover:border-indigo-400 transition-all duration-300 hover:shadow-lg">
// //                   <div className="flex items-center space-x-3 mb-4">
// //                     <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
// //                       <Zap className="w-6 h-6 text-white" />
// //                     </div>
// //                     <h3 className="text-xl font-bold text-gray-800">GPU Core</h3>
// //                   </div>
// //                   <div className="space-y-2 text-gray-700">
// //                     <p><span className="font-semibold">Model:</span> {gpuSpecs.model}</p>
// //                     <p><span className="font-semibold">Architecture:</span> {gpuSpecs.architecture}</p>
// //                     <p><span className="font-semibold">CUDA Cores:</span> {gpuSpecs.cudaCores}</p>
// //                   </div>
// //                 </div>

// //                 {/* AI & RT Cores */}
// //                 <div className="group bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-2xl p-6 border-2 border-purple-200 hover:border-purple-400 transition-all duration-300 hover:shadow-lg">
// //                   <div className="flex items-center space-x-3 mb-4">
// //                     <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
// //                       <Activity className="w-6 h-6 text-white" />
// //                     </div>
// //                     <h3 className="text-xl font-bold text-gray-800">AI & Ray Tracing</h3>
// //                   </div>
// //                   <div className="space-y-2 text-gray-700">
// //                     <p><span className="font-semibold">RT Cores:</span> {gpuSpecs.rtCores}</p>
// //                     <p><span className="font-semibold">Tensor Cores:</span> {gpuSpecs.tensorCores}</p>
// //                     <p><span className="font-semibold">Features:</span> {gpuSpecs.features}</p>
// //                   </div>
// //                 </div>

// //                 {/* Memory */}
// //                 <div className="group bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg">
// //                   <div className="flex items-center space-x-3 mb-4">
// //                     <div className="w-12 h-12 bg-cyan-600 rounded-xl flex items-center justify-center">
// //                       <Database className="w-6 h-6 text-white" />
// //                     </div>
// //                     <h3 className="text-xl font-bold text-gray-800">Memory</h3>
// //                   </div>
// //                   <div className="space-y-2 text-gray-700">
// //                     <p><span className="font-semibold">VRAM:</span> {gpuSpecs.vram}</p>
// //                     <p><span className="font-semibold">Memory Type:</span> GDDR6</p>
// //                     <p><span className="font-semibold">Memory Speed:</span> High-Speed G6</p>
// //                   </div>
// //                 </div>

// //                 {/* Performance */}
// //                 <div className="group bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-200 hover:border-emerald-400 transition-all duration-300 hover:shadow-lg">
// //                   <div className="flex items-center space-x-3 mb-4">
// //                     <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
// //                       <Gauge className="w-6 h-6 text-white" />
// //                     </div>
// //                     <h3 className="text-xl font-bold text-gray-800">Performance</h3>
// //                   </div>
// //                   <div className="space-y-2 text-gray-700">
// //                     <p><span className="font-semibold">Base Clock:</span> {gpuSpecs.baseFreq}</p>
// //                     <p><span className="font-semibold">Boost Clock:</span> {gpuSpecs.boostFreq}</p>
// //                     <p><span className="font-semibold">TDP:</span> {gpuSpecs.tdp}</p>
// //                   </div>
// //                 </div>

// //                 {/* Software */}
// //                 <div className="col-span-1 md:col-span-2 group bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-lg">
// //                   <div className="flex items-center space-x-3 mb-4">
// //                     <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
// //                       <Server className="w-6 h-6 text-white" />
// //                     </div>
// //                     <h3 className="text-xl font-bold text-gray-800">Software & Drivers</h3>
// //                   </div>
// //                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-gray-700">
// //                     <p><span className="font-semibold">Driver Version:</span> {gpuSpecs.driver}</p>
// //                     <p><span className="font-semibold">CUDA Version:</span> {gpuSpecs.cudaVersion}</p>
// //                     <p><span className="font-semibold">Support:</span> TensorFlow, PyTorch</p>
// //                   </div>
// //                 </div>

// //               </div>

// //               {/* Availability Banner */}
// //               <div className="mt-8 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-6 text-center">
// //                 <div className="text-white">
// //                   <p className="text-2xl font-bold mb-2">Available Units: {gpuSpecs.quantity}</p>
// //                   <p className="text-indigo-50">All GPUs ready for AI training, rendering, and compute-intensive workloads</p>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </section>
// //       )}

// //     </div>
// //   );
// // }


// "use client";

// import { Cpu, Zap, HardDrive, Server, Activity, Database, MemoryStick, Gauge, BarChart3 } from 'lucide-react';
// import { useState, useEffect } from 'react';

// export default function Resources() {
//   const [activeTab, setActiveTab] = useState('cpu');
//   const [animateBars, setAnimateBars] = useState(false);

//   useEffect(() => {
//     if (activeTab === 'gpu') {
//       setTimeout(() => setAnimateBars(true), 300);
//     } else {
//       setAnimateBars(false);
//     }
//   }, [activeTab]);

//   const cpuSpecs = {
//     model: "Intel Core i7-8700",
//     cores: "6 Cores / 12 Threads",
//     baseFreq: "3.20 GHz",
//     maxFreq: "4.60 GHz",
//     cache: "12 MB L3 Cache",
//     architecture: "x86_64",
//     os: "Ubuntu 22.04.5 LTS",
//     ram: "7.5 GB DDR4",
//     storage: "931.5 GB SSD",
//     virtualization: "VT-x Enabled",
//     quantity: "3 Units"
//   };

//   const gpuNodeCpuSpecs = {
//     model: "Intel Core i7-13700 (13th Gen)",
//     cores: "16 Cores / 24 Threads",
//     baseFreq: "800 MHz",
//     maxFreq: "5.20 GHz",
//     cache: "30 MB L3 Cache",
//     l2Cache: "24 MB L2 Cache",
//     architecture: "x86_64",
//     virtualization: "VT-x, VT-d, SMX"
//   };

//   const gpuSpecs = {
//     model: "NVIDIA GeForce RTX 3050 OEM",
//     architecture: "NVIDIA Ampere",
//     vram: "8 GB GDDR6",
//     cudaCores: "2304 CUDA Cores",
//     rtCores: "18 RT Cores (2nd Gen)",
//     tensorCores: "72 Tensor Cores (3rd Gen)",
//     baseFreq: "1.55 GHz",
//     boostFreq: "1.78 GHz",
//     tdp: "120W",
//     driver: "580.95.05",
//     cudaVersion: "13.0",
//     features: "Ray Tracing, DLSS, AI Acceleration",
//     quantity: "8 Units"
//   };

//   const performanceData = [
//     { name: "Control (RTX ON)", rtx3050: 72, gtx1650: 0, gtx1050: 0 },
//     { name: "Minecraft (RTX ON)", rtx3050: 65, gtx1650: 0, gtx1050: 0 },
//     { name: "Borderlands 3", rtx3050: 82, gtx1650: 38, gtx1050: 22 }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      
//       {/* Hero Section */}
//       <section className="relative pt-32 pb-20 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 opacity-50"></div>
        
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-100 to-purple-100 px-4 py-2 rounded-full mb-6 border border-indigo-200">
//             <Server className="w-4 h-4 text-indigo-600" />
//             <span className="text-sm font-semibold text-indigo-700">Computing Resources</span>
//           </div>
          
//           <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
//             <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
//               Our Infrastructure
//             </span>
//           </h1>
          
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
//             State-of-the-art computing infrastructure designed for machine learning, 
//             data science, and high-performance computing workloads.
//           </p>

//           {/* Stats Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
//             <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
//               <Cpu className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
//               <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
//                 3
//               </div>
//               <div className="text-gray-600 font-semibold">CPU Nodes</div>
//             </div>
            
//             <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
//               <Zap className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
//               <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-2">
//                 8
//               </div>
//               <div className="text-gray-600 font-semibold">GPU Nodes</div>
//             </div>
            
//             <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
//               <Activity className="w-12 h-12 text-purple-600 mx-auto mb-4" />
//               <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-fuchsia-600 bg-clip-text text-transparent mb-2">
//                 24/7
//               </div>
//               <div className="text-gray-600 font-semibold">Availability</div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Tab Navigation */}
//       <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
//         <div className="flex justify-center space-x-4">
//           <button
//             onClick={() => setActiveTab('cpu')}
//             className={`px-8 py-4 rounded-xl font-bold transition-all duration-300 ${
//               activeTab === 'cpu'
//                 ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg scale-105'
//                 : 'bg-white text-gray-600 hover:bg-gray-50 border-2 border-gray-200'
//             }`}
//           >
//             <div className="flex items-center space-x-2">
//               <Cpu className="w-5 h-5" />
//               <span>CPU Specifications</span>
//             </div>
//           </button>
          
//           <button
//             onClick={() => setActiveTab('gpu')}
//             className={`px-8 py-4 rounded-xl font-bold transition-all duration-300 ${
//               activeTab === 'gpu'
//                 ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg scale-105'
//                 : 'bg-white text-gray-600 hover:bg-gray-50 border-2 border-gray-200'
//             }`}
//           >
//             <div className="flex items-center space-x-2">
//               <Zap className="w-5 h-5" />
//               <span>GPU Specifications</span>
//             </div>
//           </button>
//         </div>
//       </section>

//       {/* CPU Specifications Table */}
//       {activeTab === 'cpu' && (
//         <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 animate-fadeIn">
//           <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            
//             {/* Table Header */}
//             <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-6">
//               <div className="flex items-center space-x-3">
//                 <Cpu className="w-8 h-8 text-white" />
//                 <h2 className="text-3xl font-bold text-white">
//                   Intel Core i7-8700 CPU Cluster
//                 </h2>
//               </div>
//               <p className="text-emerald-50 mt-2">Professional-grade processors for intensive computational tasks</p>
//             </div>

//             {/* Specifications Grid */}
//             <div className="p-8">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
//                 <div className="group bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-200 hover:border-emerald-400 transition-all duration-300 hover:shadow-lg">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
//                       <Cpu className="w-6 h-6 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">Processor</h3>
//                   </div>
//                   <div className="space-y-2 text-gray-700">
//                     <p><span className="font-semibold">Model:</span> {cpuSpecs.model}</p>
//                     <p><span className="font-semibold">Cores/Threads:</span> {cpuSpecs.cores}</p>
//                     <p><span className="font-semibold">Architecture:</span> {cpuSpecs.architecture}</p>
//                   </div>
//                 </div>

//                 <div className="group bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-lg">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
//                       <Gauge className="w-6 h-6 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">Clock Speed</h3>
//                   </div>
//                   <div className="space-y-2 text-gray-700">
//                     <p><span className="font-semibold">Base Frequency:</span> {cpuSpecs.baseFreq}</p>
//                     <p><span className="font-semibold">Max Frequency:</span> {cpuSpecs.maxFreq}</p>
//                     <p><span className="font-semibold">Cache:</span> {cpuSpecs.cache}</p>
//                   </div>
//                 </div>

//                 <div className="group bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-2xl p-6 border-2 border-purple-200 hover:border-purple-400 transition-all duration-300 hover:shadow-lg">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
//                       <MemoryStick className="w-6 h-6 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">Memory & Storage</h3>
//                   </div>
//                   <div className="space-y-2 text-gray-700">
//                     <p><span className="font-semibold">RAM:</span> {cpuSpecs.ram}</p>
//                     <p><span className="font-semibold">Storage:</span> {cpuSpecs.storage}</p>
//                     <p><span className="font-semibold">Swap:</span> 2.0 GB</p>
//                   </div>
//                 </div>

//                 <div className="group bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-6 border-2 border-indigo-200 hover:border-indigo-400 transition-all duration-300 hover:shadow-lg">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center">
//                       <Server className="w-6 h-6 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">System</h3>
//                   </div>
//                   <div className="space-y-2 text-gray-700">
//                     <p><span className="font-semibold">OS:</span> {cpuSpecs.os}</p>
//                     <p><span className="font-semibold">Kernel:</span> Linux 6.8.0</p>
//                     <p><span className="font-semibold">Virtualization:</span> {cpuSpecs.virtualization}</p>
//                   </div>
//                 </div>

//               </div>

//               <div className="mt-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-center">
//                 <div className="text-white">
//                   <p className="text-2xl font-bold mb-2">Available Units: {cpuSpecs.quantity}</p>
//                   <p className="text-emerald-50">All nodes are ready for high-performance computing tasks</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* GPU Specifications */}
//       {activeTab === 'gpu' && (
//         <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 animate-fadeIn">
          
//           {/* GPU Node CPU Specifications */}
//           <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 mb-12">
//             <div className="bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-6">
//               <div className="flex items-center space-x-3">
//                 <Cpu className="w-8 h-8 text-white" />
//                 <h2 className="text-3xl font-bold text-white">
//                   GPU Node CPU: Intel Core i7-13700 (13th Gen)
//                 </h2>
//               </div>
//               <p className="text-cyan-50 mt-2">High-performance processor powering each GPU node</p>
//             </div>

//             <div className="p-8">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
//                 <div className="group bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <div className="w-12 h-12 bg-cyan-600 rounded-xl flex items-center justify-center">
//                       <Cpu className="w-6 h-6 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">Processor</h3>
//                   </div>
//                   <div className="space-y-2 text-gray-700">
//                     <p><span className="font-semibold">Model:</span> {gpuNodeCpuSpecs.model}</p>
//                     <p><span className="font-semibold">Cores/Threads:</span> {gpuNodeCpuSpecs.cores}</p>
//                     <p><span className="font-semibold">Architecture:</span> {gpuNodeCpuSpecs.architecture}</p>
//                   </div>
//                 </div>

//                 <div className="group bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-lg">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
//                       <Gauge className="w-6 h-6 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">Performance</h3>
//                   </div>
//                   <div className="space-y-2 text-gray-700">
//                     <p><span className="font-semibold">Base Frequency:</span> {gpuNodeCpuSpecs.baseFreq}</p>
//                     <p><span className="font-semibold">Max Frequency:</span> {gpuNodeCpuSpecs.maxFreq}</p>
//                     <p><span className="font-semibold">L3 Cache:</span> {gpuNodeCpuSpecs.cache}</p>
//                   </div>
//                 </div>

//                 <div className="col-span-1 md:col-span-2 group bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-200 hover:border-indigo-400 transition-all duration-300 hover:shadow-lg">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
//                       <Server className="w-6 h-6 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">Advanced Features</h3>
//                   </div>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
//                     <p><span className="font-semibold">L2 Cache:</span> {gpuNodeCpuSpecs.l2Cache}</p>
//                     <p><span className="font-semibold">Virtualization:</span> {gpuNodeCpuSpecs.virtualization}</p>
//                   </div>
//                 </div>

//               </div>
//             </div>
//           </div>

//           {/* GPU Specifications */}
//           <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            
//             <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-8 py-6">
//               <div className="flex items-center space-x-3">
//                 <Zap className="w-8 h-8 text-white" />
//                 <h2 className="text-3xl font-bold text-white">
//                   NVIDIA GeForce RTX 3050 OEM GPU Cluster
//                 </h2>
//               </div>
//               <p className="text-indigo-50 mt-2">Ampere architecture with Ray Tracing & AI acceleration</p>
//             </div>

//             {/* Performance Chart */}
//             <div className="p-8 bg-gradient-to-br from-slate-900 to-slate-800">
//               <div className="mb-6 text-center">
//                 <h3 className="text-3xl font-bold text-white mb-2">Performance Comparison</h3>
//                 <p className="text-gray-400">RTX 3050 delivers superior gaming and compute performance</p>
//               </div>

//               <div className="space-y-6">
//                 {performanceData.map((item, index) => (
//                   <div key={index} className="space-y-2">
//                     <div className="flex justify-between items-center mb-2">
//                       <span className="text-white font-semibold text-lg">{item.name}</span>
//                       <div className="flex items-center space-x-4 text-sm">
//                         <span className="flex items-center">
//                           <span className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mr-2"></span>
//                           <span className="text-gray-300">RTX 3050</span>
//                         </span>
//                         <span className="flex items-center">
//                           <span className="w-3 h-3 bg-gray-500 rounded-full mr-2"></span>
//                           <span className="text-gray-300">GTX 1650</span>
//                         </span>
//                         <span className="flex items-center">
//                           <span className="w-3 h-3 bg-gray-600 rounded-full mr-2"></span>
//                           <span className="text-gray-300">GTX 1050</span>
//                         </span>
//                       </div>
//                     </div>
                    
//                     {/* RTX 3050 Bar */}
//                     <div className="relative h-8 bg-gray-700/50 rounded-lg overflow-hidden">
//                       <div 
//                         className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-400 via-emerald-500 to-green-400 rounded-lg transition-all duration-1000 ease-out flex items-center justify-end pr-3"
//                         style={{ width: animateBars ? `${item.rtx3050}%` : '0%' }}
//                       >
//                         <span className="text-white font-bold text-sm">{item.rtx3050} FPS</span>
//                       </div>
//                     </div>

//                     {/* GTX 1650 Bar */}
//                     {item.gtx1650 > 0 && (
//                       <div className="relative h-6 bg-gray-700/50 rounded-lg overflow-hidden">
//                         <div 
//                           className="absolute inset-y-0 left-0 bg-gray-500 rounded-lg transition-all duration-1000 ease-out delay-200 flex items-center justify-end pr-3"
//                           style={{ width: animateBars ? `${item.gtx1650}%` : '0%' }}
//                         >
//                           <span className="text-white font-semibold text-xs">{item.gtx1650} FPS</span>
//                         </div>
//                       </div>
//                     )}

//                     {/* GTX 1050 Bar */}
//                     {item.gtx1050 > 0 && (
//                       <div className="relative h-6 bg-gray-700/50 rounded-lg overflow-hidden">
//                         <div 
//                           className="absolute inset-y-0 left-0 bg-gray-600 rounded-lg transition-all duration-1000 ease-out delay-400 flex items-center justify-end pr-3"
//                           style={{ width: animateBars ? `${item.gtx1050}%` : '0%' }}
//                         >
//                           <span className="text-white font-semibold text-xs">{item.gtx1050} FPS</span>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* GPU Image Placeholder */}
//             <div className="p-8 bg-gradient-to-br from-indigo-50 to-purple-50">
//               <div className="bg-white rounded-2xl p-8 border-2 border-indigo-200 text-center">
//                 <div className="w-full h-64 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center mb-4">
//                   <div className="text-center">
//                     <Zap className="w-20 h-20 text-indigo-600 mx-auto mb-4" />
//                     <p className="text-gray-600 font-semibold">rtx3050.png</p>
//                     <p className="text-sm text-gray-500 mt-2">Place your RTX 3050 image here</p>
//                   </div>
//                 </div>
//                 <p className="text-gray-700 italic">NVIDIA GeForce RTX 3050 with Ampere Architecture</p>
//               </div>
//             </div>

//             {/* GPU Specifications Grid */}
//             <div className="p-8">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
//                 <div className="group bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-6 border-2 border-indigo-200 hover:border-indigo-400 transition-all duration-300 hover:shadow-lg">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
//                       <Zap className="w-6 h-6 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">GPU Core</h3>
//                   </div>
//                   <div className="space-y-2 text-gray-700">
//                     <p><span className="font-semibold">Model:</span> {gpuSpecs.model}</p>
//                     <p><span className="font-semibold">Architecture:</span> {gpuSpecs.architecture}</p>
//                     <p><span className="font-semibold">CUDA Cores:</span> {gpuSpecs.cudaCores}</p>
//                   </div>
//                 </div>

//                 <div className="group bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-2xl p-6 border-2 border-purple-200 hover:border-purple-400 transition-all duration-300 hover:shadow-lg">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
//                       <Activity className="w-6 h-6 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">AI & Ray Tracing</h3>
//                   </div>
//                   <div className="space-y-2 text-gray-700">
//                     <p><span className="font-semibold">RT Cores:</span> {gpuSpecs.rtCores}</p>
//                     <p><span className="font-semibold">Tensor Cores:</span> {gpuSpecs.tensorCores}</p>
//                     <p><span className="font-semibold">Features:</span> {gpuSpecs.features}</p>
//                   </div>
//                 </div>

//                 <div className="group bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <div className="w-12 h-12 bg-cyan-600 rounded-xl flex items-center justify-center">
//                       <Database className="w-6 h-6 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">Memory</h3>
//                   </div>
//                   <div className="space-y-2 text-gray-700">
//                     <p><span className="font-semibold">VRAM:</span> {gpuSpecs.vram}</p>
//                     <p><span className="font-semibold">Memory Type:</span> GDDR6</p>
//                     <p><span className="font-semibold">Memory Speed:</span> High-Speed G6</p>
//                   </div>
//                 </div>

//                 <div className="group bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-200 hover:border-emerald-400 transition-all duration-300 hover:shadow-lg">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
//                       <Gauge className="w-6 h-6 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">Performance</h3>
//                   </div>
//                   <div className="space-y-2 text-gray-700">
//                     <p><span className="font-semibold">Base Clock:</span> {gpuSpecs.baseFreq}</p>
//                     <p><span className="font-semibold">Boost Clock:</span> {gpuSpecs.boostFreq}</p>
//                     <p><span className="font-semibold">TDP:</span> {gpuSpecs.tdp}</p>
//                   </div>
//                 </div>

//                 <div className="col-span-1 md:col-span-2 group bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-lg">
//                   <div className="flex items-center space-x-3 mb-4">
//                     <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
//                       <Server className="w-6 h-6 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">Software & Drivers</h3>
//                   </div>
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-gray-700">
//                     <p><span className="font-semibold">Driver Version:</span> {gpuSpecs.driver}</p>
//                     <p><span className="font-   semibold">CUDA Version:</span> {gpuSpecs.cudaVersion}</p>
//                     <p><span className="font-semibold">Support:</span> TensorFlow, PyTorch</p>
//                   </div>
//                 </div>


//   const cpuSpecs = {
//     model: "Intel Core i7-8700",
//     cores: "6 Cores / 12 Threads",
//     baseFreq: "3.20 GHz",
//     maxFreq: "4.60 GHz",
//     cache: "12 MB L3 Cache",
//     architecture: "x86_64",
//     os: "Ubuntu 22.04.5 LTS",
//     ram: "8 GB DDR4",
//     storage: "512 GB HDD",
//     virtualization: "VT-x Enabled",
//     quantity: "3 Units"
//   };

// const gpuNodeCpuSpecs = {
//     model: "Intel Core i7-13700 (13th Gen)",
//     cores: "16 Cores / 24 Threads", 
//     baseFreq: "800 MHz", 
//     maxFreq: "5.20 GHz",
//     pCoreMaxTurbo: "5.10 GHz",
//     eCoreMaxTurbo: "4.10 GHz",
//     pCoreBase: "2.10 GHz",
//     eCoreBase: "1.50 GHz",
//     cache: "30 MB L3 Cache",
//     l2Cache: "24 MB L2 Cache",
//     architecture: "x86_64",
//     virtualization: "VT-x",
//     ram: "16 GB DDR4",
//     storage: "1 TB NVMe SSD",
//     swap: "0 B",
//     os: "Ubuntu 22.04.5 LTS"
//   };

//   const pcSpecs = {
//     model: "HP ProDesk 600 G4 Microtower",
//     formFactor: "Microtower",
//     memorySlots: "4 DIMM",
//     maxMemory: "Up to 64 GB DDR4-2666 SDRAM",
//     networking: "Intel I210/I219 Gigabit LAN"
//   };

//   const pcSpecs_gpu = {
//     model: "Lenovo ThinkCentre M70t Gen 4 Tower",
//     formFactor: "Tower (13.6L volume)",
//     memorySlots: "4 DIMM",
//     maxMemory: "Up to 128 GB DDR4-3200 RAM",
//     networking: "Gigabit Ethernet port (RJ-45) 10/100/1000 Mbps"
//   };

//   const gpuSpecs = {
//     model: "NVIDIA GeForce RTX 3050 OEM",
//     architecture: "NVIDIA Ampere",
//     vram: "8 GB GDDR6",
//     cudaCores: "2304 CUDA Cores",
//     rtCores: "18 RT Cores (2nd Gen)",
//     tensorCores: "72 Tensor Cores (3rd Gen)",
//     baseFreq: "1.55 GHz",
//     boostFreq: "1.78 GHz",
//     tdp: "120W",
//     driver: "580.95.05",
//     cudaVersion: "13.0",
//     features: "Ray Tracing, DLSS, AI Acceleration",
//     quantity: "8 Units"
//   };

"use client";
import Image from 'next/image';

import { Cpu, Zap, Server, Activity, Database, MemoryStick, Gauge, Monitor } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export default function Resources() {
  const [activeTab, setActiveTab] = useState('cpu');
  const [animateBars, setAnimateBars] = useState(false);
  const performanceRef = useRef(null);

  // Use IntersectionObserver to trigger animation only when the chart is in view
  useEffect(() => {
    if (activeTab === 'gpu') {
      setAnimateBars(false); // Reset animation state when switching to GPU tab

      const observer = new IntersectionObserver(
        (entries) => {
          // If the chart comes into view (even 10%), trigger the animation
          if (entries[0].isIntersecting) {
            setAnimateBars(true);
            observer.disconnect(); // Stop observing once triggered so it doesn't reset
          }
        },
        { threshold: 0.1 } // 0.1 means 10% of the element is visible
      );

      if (performanceRef.current) {
        observer.observe(performanceRef.current);
      }

      return () => observer.disconnect();
    } else {
      setAnimateBars(false);
    }
  }, [activeTab]);

  const cpuSpecs = {
    model: "Intel Core i7-8700",
    cores: "6 Cores / 12 Threads",
    baseFreq: "3.20 GHz",
    maxFreq: "4.60 GHz",
    cache: "12 MB L3 Cache",
    architecture: "x86_64",
    os: "Ubuntu 22.04.5 LTS",
    ram: "8 GB DDR4",
    storage: "512 GB HDD",
    virtualization: "VT-x Enabled",
    quantity: "3 Units"
  };

  const gpuNodeCpuSpecs = {
    model: "Intel Core i7-13700 (13th Gen)",
    cores: "16 Cores / 24 Threads", 
    baseFreq: "800 MHz", 
    maxFreq: "5.20 GHz",
    pCoreMaxTurbo: "5.10 GHz",
    eCoreMaxTurbo: "4.10 GHz",
    pCoreBase: "2.10 GHz",
    eCoreBase: "1.50 GHz",
    cache: "30 MB L3 Cache",
    l2Cache: "24 MB L2 Cache",
    architecture: "x86_64",
    virtualization: "VT-x",
    ram: "16 GB DDR4",
    storage: "1 TB NVMe SSD",
    swap: "0 B",
    os: "Ubuntu 22.04.5 LTS"
  };

  const pcSpecs = {
    model: "HP ProDesk 600 G4 Microtower",
    formFactor: "Microtower",
    memorySlots: "4 DIMM",
    maxMemory: "Up to 64 GB DDR4-2666 SDRAM",
    networking: "Intel I210/I219 Gigabit LAN"
  };

  const pcSpecs_gpu = {
    model: "Lenovo ThinkCentre M70t Gen 4 Tower",
    formFactor: "Tower (13.6L volume)",
    memorySlots: "4 DIMM",
    maxMemory: "Up to 128 GB DDR4-3200 RAM",
    networking: "Gigabit Ethernet port (RJ-45) 10/100/1000 Mbps"
  };

  const gpuSpecs = {
    model: "NVIDIA GeForce RTX 3050 OEM",
    architecture: "NVIDIA Ampere",
    vram: "8 GB GDDR6",
    cudaCores: "2304",
    rtCores: "18 (2nd Gen)",
    tensorCores: "72 (3rd Gen)",
    baseFreq: "1.55 GHz",
    boostFreq: "2.10 GHz",
    tdp: "120 W",
    driver: "580.95.05",
    cudaDriverSupport: "13.0",
    cudaToolkit: "11.8",
    features: "Ray Tracing, DLSS, Tensor AI Acceleration",
    quantity: "5 Unit"
  };

  const performanceData = [
    { 
      name: "Control (RTX ON)", 
      rtx3050: { fps: 72, color: "from-green-400 to-emerald-500" },
      gtx1650: { fps: 0, color: "bg-gray-500" },
      gtx1050: { fps: 0, color: "bg-gray-600" }
    },
    { 
      name: "Minecraft (RTX ON)", 
      rtx3050: { fps: 65, color: "from-green-400 to-emerald-500" },
      gtx1650: { fps: 0, color: "bg-gray-500" },
      gtx1050: { fps: 0, color: "bg-gray-600" }
    },
    { 
      name: "Borderlands 3", 
      rtx3050: { fps: 82, color: "from-green-400 to-emerald-500" },
      gtx1650: { fps: 38, color: "bg-gray-500" },
      gtx1050: { fps: 22, color: "bg-gray-600" }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white font-sans">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes smoothFlow {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-flow {
          animation: smoothFlow 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
      
      {/* Hero Section */}
      <section className="relative pt-10 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 opacity-50"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-100 to-purple-100 px-4 py-2 rounded-full mb-6 border border-indigo-200 animate-fadeIn">
            <Server className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-semibold text-indigo-700">Computing Resources</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fadeIn" style={{animationDelay: '0.1s'}}>
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              Our Infrastructure
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8 animate-fadeIn" style={{animationDelay: '0.2s'}}>
            State-of-the-art computing infrastructure designed for machine learning, 
            data science, and high-performance computing workloads.
          </p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
            {[
              { icon: Cpu, value: "3", label: "CPU Nodes", gradient: "from-emerald-600 to-teal-600", delay: "0.3s" },
              { icon: Zap, value: "5", label: "GPU Nodes", gradient: "from-indigo-600 to-blue-600", delay: "0.4s" },
              { icon: Activity, value: "24/7", label: "Availability", gradient: "from-purple-600 to-fuchsia-600", delay: "0.5s" }
            ].map((stat, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 animate-fadeIn group"
                style={{animationDelay: stat.delay}}
              >
                <stat.icon className="w-12 h-12 text-indigo-600 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <div className={`text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                  {stat.value}
                </div>
                <div className="text-gray-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex justify-center space-x-12">
          <button
            onClick={() => setActiveTab('cpu')}
            className={`relative px-8 py-4 rounded-xl font-bold transition-all duration-500 ease-out ${
              activeTab === 'cpu'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-xl scale-105 z-10 ring-4 ring-emerald-100'
                : 'bg-white text-gray-600 hover:bg-gray-50 border-2 border-gray-100 hover:border-emerald-200 hover:shadow-lg'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Cpu className={`w-5 h-5 transition-transform duration-300 ${activeTab === 'cpu' ? 'scale-110' : ''}`} />
              <span>CPU Node Specifications</span>
            </div>
          </button>
          
          <button
            onClick={() => setActiveTab('gpu')}
            className={`relative px-8 py-4 rounded-xl font-bold transition-all duration-500 ease-out ${
              activeTab === 'gpu'
                ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-xl scale-105 z-10 ring-4 ring-indigo-100'
                : 'bg-white text-gray-600 hover:bg-gray-50 border-2 border-gray-100 hover:border-indigo-200 hover:shadow-lg'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Zap className={`w-5 h-5 transition-transform duration-300 ${activeTab === 'gpu' ? 'scale-110' : ''}`} />
              <span>GPU Node Specifications</span>
            </div>
          </button>
        </div>
      </section>

      {/* CPU Specifications */}
      {activeTab === 'cpu' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 animate-flow">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-6">
              <div className="flex items-center space-x-3">
                <Cpu className="w-8 h-8 text-white animate-pulse" />
                <h2 className="text-3xl font-bold text-white">
                  Intel Core i7-8700 CPU Cluster
                </h2>
              </div>
              <p className="text-emerald-50 mt-2">Professional-grade processors for intensive computational tasks</p>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div className="col-span-1 md:col-span-2 group bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-200 hover:border-emerald-400 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                      <Monitor className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">PC Specifications</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                    <p><span className="font-semibold">Model:</span> {pcSpecs.model}</p>
                    <p><span className="font-semibold">Form Factor:</span> {pcSpecs.formFactor}</p>
                    <p><span className="font-semibold">Memory Slots:</span> {pcSpecs.memorySlots}</p>
                    <p><span className="font-semibold">Max Memory:</span> {pcSpecs.maxMemory}</p>
                    <div className="col-span-1 md:col-span-2">
                      <p><span className="font-semibold">Networking:</span> {pcSpecs.networking}</p>
                    </div>
                  </div>
                </div>
                
                {[
                  { title: "Processor", icon: Cpu, color: "emerald", data: [
                    ["Model", cpuSpecs.model],
                    ["Cores/Threads", cpuSpecs.cores],
                    ["Architecture", cpuSpecs.architecture]
                  ]},
                  { title: "Clock Speed", icon: Gauge, color: "blue", data: [
                    ["Base Frequency", cpuSpecs.baseFreq],
                    ["Max Frequency", cpuSpecs.maxFreq],
                    ["Cache", cpuSpecs.cache]
                  ]},
                  { title: "Memory & Storage", icon: MemoryStick, color: "purple", data: [
                    ["RAM", cpuSpecs.ram],
                    ["Storage", cpuSpecs.storage],
                    ["Swap", "2.0 GB"]
                  ]},
                  { title: "System", icon: Server, color: "indigo", data: [
                    ["OS", cpuSpecs.os],
                    ["Kernel", "Linux 6.8.0"],
                    ["Virtualization", cpuSpecs.virtualization]
                  ]}
                ].map((card, idx) => (
                  <div key={idx} className={`group bg-gradient-to-br from-${card.color}-50 to-${card.color}-100 rounded-2xl p-6 border-2 border-${card.color}-200 hover:border-${card.color}-400 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]`}>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`w-12 h-12 bg-${card.color}-500 rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300`}>
                        <card.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800">{card.title}</h3>
                    </div>
                    <div className="space-y-2 text-gray-700">
                      {card.data.map(([label, value], i) => (
                        <p key={i}><span className="font-semibold">{label}:</span> {value}</p>
                      ))}
                    </div>
                  </div>
                ))}

              </div>

              <div className="mt-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-center hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.01]">
                <div className="text-white">
                  <p className="text-2xl font-bold mb-2">Available Units: {cpuSpecs.quantity}</p>
                  <p className="text-emerald-50">All nodes are ready for high-performance computing tasks</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* GPU Specifications */}
      {activeTab === 'gpu' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 animate-flow">
          
          {/* GPU Node CPU */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 mb-12">
            <div className="bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-6">
              <div className="flex items-center space-x-3">
                <Cpu className="w-8 h-8 text-white animate-pulse" />
                <h2 className="text-3xl font-bold text-white">
                  GPU Node CPU: {gpuNodeCpuSpecs.model}
                </h2>
              </div>
              <p className="text-cyan-50 mt-2">High-performance processor powering each GPU node</p>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="col-span-1 md:col-span-2 group bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-cyan-600 rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                      <Monitor className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">PC Specifications</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                    <p><span className="font-semibold">Model:</span> {pcSpecs_gpu.model}</p>
                    <p><span className="font-semibold">Form Factor:</span> {pcSpecs_gpu.formFactor}</p>
                    <p><span className="font-semibold">Memory Slots:</span> {pcSpecs_gpu.memorySlots}</p>
                    <p><span className="font-semibold">Max Memory:</span> {pcSpecs_gpu.maxMemory}</p>
                    <div className="col-span-1 md:col-span-2">
                      <p><span className="font-semibold">Networking:</span> {pcSpecs_gpu.networking}</p>
                    </div>
                  </div>
                </div>

                <div className="group bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-cyan-600 rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                      <Cpu className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Processor</h3>
                  </div>
                  <div className="space-y-2 text-gray-700">
                    <p><span className="font-semibold">Model:</span> {gpuNodeCpuSpecs.model}</p>
                    <p><span className="font-semibold">Cores/Threads:</span> {gpuNodeCpuSpecs.cores}</p>
                    <p><span className="font-semibold">Architecture:</span> {gpuNodeCpuSpecs.architecture}</p>
                  </div>
                </div>

                <div className="group bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                      <Gauge className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Clock Speed</h3>
                  </div>
                  <div className="space-y-2 text-gray-700">
                    <p><span className="font-semibold">Max Turbo:</span> {gpuNodeCpuSpecs.maxFreq}</p>
                    <p><span className="font-semibold">P-core Max:</span> {gpuNodeCpuSpecs.pCoreMaxTurbo}</p>
                    <p><span className="font-semibold">E-core Max:</span> {gpuNodeCpuSpecs.eCoreMaxTurbo}</p>
                    <p><span className="font-semibold">Cache:</span> {gpuNodeCpuSpecs.cache}</p>
                  </div>
                </div>

                <div className="group bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-2xl p-6 border-2 border-purple-200 hover:border-purple-400 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                      <MemoryStick className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Memory & Storage</h3>
                  </div>
                  <div className="space-y-2 text-gray-700">
                    <p><span className="font-semibold">RAM:</span> {gpuNodeCpuSpecs.ram}</p>
                    <p><span className="font-semibold">Storage:</span> {gpuNodeCpuSpecs.storage}</p>
                    <p><span className="font-semibold">Swap:</span> {gpuNodeCpuSpecs.swap}</p>
                  </div>
                </div>

                <div className="group bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-200 hover:border-indigo-400 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                      <Server className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">System</h3>
                  </div>
                  <div className="space-y-2 text-gray-700">
                    <p><span className="font-semibold">OS:</span> {gpuNodeCpuSpecs.os}</p>
                    <p><span className="font-semibold">Kernel:</span> Linux 6.8.0</p>
                    <p><span className="font-semibold">Virtualization:</span> {gpuNodeCpuSpecs.virtualization}</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* GPU Specifications */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            
            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-8 py-6">
              <div className="flex items-center space-x-3">
                <Zap className="w-8 h-8 text-white animate-pulse" />
                <h2 className="text-3xl font-bold text-white">
                  NVIDIA GeForce RTX 3050 OEM GPU Cluster
                </h2>
              </div>
              <p className="text-indigo-50 mt-2">Ampere architecture with Ray Tracing & AI acceleration</p>
            </div>

            {/* Performance Chart */}
            <div 
              ref={performanceRef}
              className="p-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
            >
              <div className="mb-8 text-center">
                <h3 className="text-4xl font-bold text-white mb-3 animate-pulse">Performance Comparison</h3>
                <p className="text-gray-400 text-lg">RTX 3050 delivers superior gaming and compute performance</p>
              </div>

              <div className="space-y-8">
                {performanceData.map((game, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-white font-bold text-xl">{game.name}</span>
                      <div className="flex items-center space-x-6 text-sm">
                        <span className="flex items-center">
                          <span className="w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mr-2 animate-pulse"></span>
                          <span className="text-gray-300 font-semibold">RTX 3050</span>
                        </span>
                        <span className="flex items-center">
                          <span className="w-4 h-4 bg-gray-500 rounded-full mr-2"></span>
                          <span className="text-gray-300 font-semibold">GTX 1650</span>
                        </span>
                        <span className="flex items-center">
                          <span className="w-4 h-4 bg-gray-600 rounded-full mr-2"></span>
                          <span className="text-gray-300 font-semibold">GTX 1050</span>
                        </span>
                      </div>
                    </div>
                    
                    {/* RTX 3050 Bar */}
                    <div className="relative h-10 bg-slate-700/50 rounded-xl overflow-hidden border border-slate-600/50">
                      <div 
                        className={`absolute inset-y-0 left-0 bg-gradient-to-r ${game.rtx3050.color} rounded-xl transition-all duration-1000 ease-out flex items-center justify-end pr-4 shadow-lg shadow-green-500/50`}
                        style={{ 
                          width: animateBars ? `${game.rtx3050.fps}%` : '0%',
                          transitionDelay: `${index * 100}ms`
                        }}
                      >
                        {game.rtx3050.fps > 0 && (
                          <span className="text-white font-bold text-base">{game.rtx3050.fps} FPS</span>
                        )}
                      </div>
                    </div>

                    {/* GTX 1650 Bar */}
                    <div className="relative h-8 bg-slate-700/50 rounded-xl overflow-hidden border border-slate-600/50">
                      <div 
                        className={`absolute inset-y-0 left-0 ${game.gtx1650.color} rounded-xl transition-all duration-1000 ease-out flex items-center justify-end pr-4`}
                        style={{ 
                          width: animateBars ? `${game.gtx1650.fps}%` : '0%',
                          transitionDelay: `${index * 100 + 200}ms`
                        }}
                      >
                        {game.gtx1650.fps > 0 && (
                          <span className="text-white font-semibold text-sm">{game.gtx1650.fps} FPS</span>
                        )}
                      </div>
                    </div>

                    {/* GTX 1050 Bar */}
                    <div className="relative h-8 bg-slate-700/50 rounded-xl overflow-hidden border border-slate-600/50">
                      <div 
                        className={`absolute inset-y-0 left-0 ${game.gtx1050.color} rounded-xl transition-all duration-1000 ease-out flex items-center justify-end pr-4`}
                        style={{ 
                          width: animateBars ? `${game.gtx1050.fps}%` : '0%',
                          transitionDelay: `${index * 100 + 400}ms`
                        }}
                      >
                        {game.gtx1050.fps > 0 && (
                          <span className="text-white font-semibold text-sm">{game.gtx1050.fps} FPS</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* GPU Image Placeholder */}
            <div className="p-8 bg-gradient-to-br from-indigo-50 to-purple-50">
              <div className="bg-white rounded-2xl p-8 border-2 border-indigo-200 text-center hover:shadow-2xl transition-all duration-300 hover:scale-[1.01]">
                <div className="w-full h-64 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center mb-4 overflow-hidden relative">
                  {/* REPLACE THE ICON WITH THIS IMAGE TAG */}
                  <img 
                    src="/images/rtx3050.png"
                    alt="NVIDIA GeForce RTX 3050"
                    className="w-full h-full object-contain hover:scale-110 transition-transform duration-500 drop-shadow-2xl"
                  />

                  {/* <img 
                    src="https://www.gigabyte.com/FileUpload/Global/KeyFeature/2029/innergigabyteimages/kf-img.png" 
                    alt="NVIDIA GeForce RTX 3050"
                    className="w-full h-full object-contain hover:scale-110 transition-transform duration-500 drop-shadow-2xl"
                  /> */}
                </div>
                <p className="text-gray-700 italic">NVIDIA GeForce RTX 3050 OEM</p>
              </div>
            </div>

            {/* GPU Specs Grid */}
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {[
                  { title: "GPU Core", icon: Zap, color: "indigo", data: [
                    ["Model", gpuSpecs.model],
                    ["Architecture", gpuSpecs.architecture],
                    ["CUDA Cores", gpuSpecs.cudaCores]
                  ]},
                  { title: "AI & Ray Tracing", icon: Activity, color: "purple", data: [
                    ["RT Cores", gpuSpecs.rtCores],
                    ["Tensor Cores", gpuSpecs.tensorCores],
                    ["Features", gpuSpecs.features]
                  ]},
                  { title: "Memory", icon: Database, color: "cyan", data: [
                    ["VRAM", gpuSpecs.vram],
                    ["Memory Type", "GDDR6"],
                    ["Memory Speed", "High-Speed G6"]
                  ]},
                  { title: "Performance", icon: Gauge, color: "emerald", data: [
                    ["Base Clock", gpuSpecs.baseFreq],
                    ["Boost Clock", gpuSpecs.boostFreq],
                    ["TDP", gpuSpecs.tdp]
                  ]},
                  { title: "Software & Drivers", icon: Server, color: "blue", colSpan: "col-span-1 md:col-span-2", data: [
                    ["Driver Version", gpuSpecs.driver],
                    ["CUDA Driver Support", gpuSpecs.cudaDriverSupport],
                    ["CUDA Toolkit", gpuSpecs.cudaToolkit],
                    ["OS Support", "Linux / Windows"]
                  ]}
                ].map((card, idx) => (
                  <div key={idx} className={`${card.colSpan || ''} group bg-gradient-to-br from-${card.color}-50 to-${card.color}-100 rounded-2xl p-6 border-2 border-${card.color}-200 hover:border-${card.color}-400 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]`}>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`w-12 h-12 bg-${card.color}-600 rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300`}>
                        <card.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800">{card.title}</h3>
                    </div>
                    <div className={`${card.title === "Software & Drivers" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" : "space-y-2"} text-gray-700`}>
                      {card.data.map(([label, value], i) => (
                        <p key={i}><span className="font-semibold">{label}:</span> {value}</p>
                      ))}
                    </div>
                  </div>
                ))}

              </div>

              {/* Footer inside GPU tab */}
              <div className="mt-8 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-6 text-center hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.01]">
                <div className="text-white">
                  <p className="text-2xl font-bold mb-2">Available Units: {gpuSpecs.quantity}</p>
                  <p className="text-indigo-50">High-availability GPU clusters ready for deployment</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}