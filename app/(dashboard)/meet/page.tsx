'use client';

import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Video as VideoIcon, VideoOff, PhoneOff, Send, MessageSquare, Sparkles, UserCheck } from 'lucide-react';

export default function RealVideoMeetPage() {
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: string; text: string }>>([
    { sender: 'System', text: 'Real WebRTC channel initialized. Open another tab at /meet to test P2P call!' },
  ]);
  const [inputMsg, setInputMsg] = useState('');

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const channelRef = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    const channel = new BroadcastChannel('taskflow-webrtc-room');
    channelRef.current = channel;

    const pc = new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
    });
    pcRef.current = pc;

    pc.ontrack = (event) => {
      if (remoteVideoRef.current && event.streams[0]) {
        remoteVideoRef.current.srcObject = event.streams[0];
        setIsConnected(true);
      }
    };

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        channel.postMessage({ type: 'candidate', candidate: event.candidate });
      }
    };

    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((stream) => {
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
        stream.getTracks().forEach((track) => pc.addTrack(track, stream));
        channel.postMessage({ type: 'join' });
      })
      .catch((err) => console.error('Media access error:', err));

    channel.onmessage = async (event) => {
      const data = event.data;

      if (data.type === 'join') {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        channel.postMessage({ type: 'offer', offer });
      } else if (data.type === 'offer') {
        await pc.setRemoteDescription(new RTCSessionDescription(data.offer));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        channel.postMessage({ type: 'answer', answer });
      } else if (data.type === 'answer') {
        await pc.setRemoteDescription(new RTCSessionDescription(data.answer));
      } else if (data.type === 'candidate') {
        try {
          await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
        } catch (e) {
          console.error('Error adding ICE candidate', e);
        }
      } else if (data.type === 'chat') {
        setMessages((prev) => [...prev, data.message]);
      }
    };

    return () => {
      channel.close();
      pc.close();
    };
  }, []);

  const toggleMic = () => {
    if (localVideoRef.current && localVideoRef.current.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      stream.getAudioTracks().forEach((t) => (t.enabled = !micOn));
      setMicOn(!micOn);
    }
  };

  const toggleCamera = () => {
    if (localVideoRef.current && localVideoRef.current.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      stream.getVideoTracks().forEach((t) => (t.enabled = !cameraOn));
      setCameraOn(!cameraOn);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    const msg = { sender: 'You', text: inputMsg };
    setMessages((prev) => [...prev, msg]);

    channelRef.current?.postMessage({
      type: 'chat',
      message: { sender: 'Peer Tab', text: inputMsg },
    });
    setInputMsg('');
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col space-y-4">
      <div className="flex items-center justify-between bg-[#0e1422] border border-[#1a2333] p-4 rounded-2xl">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
          <div>
            <h1 className="text-sm font-bold text-white">Live Real-Time WebRTC Video Room</h1>
            <p className="text-[11px] text-gray-400 font-mono">
              Status: {isConnected ? 'Connected to Remote Peer' : 'Waiting for 2nd tab to join...'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-[#080a0f] px-3 py-1.5 rounded-xl border border-[#1a2333] text-xs font-mono text-indigo-400">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Peer-to-Peer Encrypted</span>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4 min-h-0">
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#080a0f] p-4 rounded-2xl border border-[#1a2333] relative">
          <div className="relative rounded-xl overflow-hidden bg-[#0e1422] border border-[#1a2333] flex items-center justify-center min-h-[220px]">
            <video ref={localVideoRef} autoPlay playsInline muted className="w-full h-full object-cover transform -scale-x-100" />
            <div className="absolute bottom-3 left-3 bg-[#080a0f]/80 backdrop-blur-md border border-[#1a2333] px-2.5 py-1 rounded-lg text-xs font-semibold text-white">
              You (Local Feed)
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden bg-[#0e1422] border border-[#1a2333] flex items-center justify-center min-h-[220px]">
            <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-full object-cover" />
            {!isConnected && (
              <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2 bg-[#0e1422]/90">
                <UserCheck className="w-8 h-8 text-gray-500 animate-pulse" />
                <p className="text-xs text-gray-400 text-center px-4">
                  Open <span className="text-indigo-400 font-mono">http://localhost:3000/meet</span> in another tab to connect!
                </p>
              </div>
            )}
            <div className="absolute bottom-3 left-3 bg-[#080a0f]/80 backdrop-blur-md border border-[#1a2333] px-2.5 py-1 rounded-lg text-xs font-semibold text-white">
              Remote Collaborator
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-[#1a2333] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#1a2333]">
              <div className="flex items-center space-x-2 text-xs font-bold text-white">
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                <span>Real-time Chat</span>
              </div>
            </div>

            <div className="space-y-3 mt-4 max-h-[300px] overflow-y-auto pr-1">
              {messages.map((m, i) => (
                <div key={i} className="text-xs bg-[#080a0f] p-2.5 rounded-xl border border-[#1a2333]">
                  <p className="font-bold text-indigo-400 text-[10px]">{m.sender}</p>
                  <p className="text-gray-200 mt-0.5">{m.text}</p>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSendMessage} className="mt-4 flex items-center space-x-2">
            <input
              type="text"
              placeholder="Type message..."
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              className="flex-1 bg-[#080a0f] border border-[#1a2333] rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
            />
            <button type="submit" className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      <div className="bg-[#0e1422] border border-[#1a2333] p-3 rounded-2xl flex items-center justify-center space-x-4">
        <button
          onClick={toggleMic}
          className={`p-3 rounded-xl border transition-all ${
            micOn ? 'bg-[#161f33] border-[#1a2333] text-white' : 'bg-rose-600/20 border-rose-500/30 text-rose-400'
          }`}
        >
          {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
        </button>

        <button
          onClick={toggleCamera}
          className={`p-3 rounded-xl border transition-all ${
            cameraOn ? 'bg-[#161f33] border-[#1a2333] text-white' : 'bg-rose-600/20 border-rose-500/30 text-rose-400'
          }`}
        >
          {cameraOn ? <VideoIcon className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
        </button>

        <a href="/dashboard" className="p-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl shadow-lg shadow-rose-600/20">
          <PhoneOff className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
