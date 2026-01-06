
import React, { useEffect, useRef, useState } from 'react';
import { User, CallType } from '../types';

interface CallViewProps {
  type: CallType;
  participant: User;
  onClose: () => void;
}

const CallView: React.FC<CallViewProps> = ({ type, participant, onClose }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(type === 'voice');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (type === 'video') {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => console.error("Media error:", err));
    }
  }, [type]);

  const toggleVideo = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getVideoTracks().forEach(track => track.enabled = !track.enabled);
      setIsVideoOff(!isVideoOff);
    }
  };

  const toggleMute = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getAudioTracks().forEach(track => track.enabled = !track.enabled);
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-gray-900 flex flex-col animate-in fade-in duration-300">
      <div className="flex-1 relative flex items-center justify-center p-4">
        {/* Remote participant (Mock) */}
        <div className="w-full h-full flex items-center justify-center bg-gray-800 rounded-3xl overflow-hidden shadow-2xl relative">
          <img src={participant.avatar} className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-30" />
          <div className="z-10 flex flex-col items-center">
            <img src={participant.avatar} className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-white/20 shadow-xl" />
            <h3 className="mt-6 text-2xl md:text-3xl font-bold text-white">{participant.name}</h3>
            <p className="mt-2 text-blue-400 font-medium">Calling...</p>
          </div>
          
          {/* Local video preview */}
          {type === 'video' && !isVideoOff && (
            <div className="absolute bottom-6 right-6 w-32 h-48 md:w-48 md:h-64 bg-black rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover mirror" />
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="h-32 bg-gray-950 flex items-center justify-center gap-6 md:gap-12 px-6">
        <button 
          onClick={toggleMute}
          className={`p-4 md:p-5 rounded-full transition-all ${isMuted ? 'bg-red-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          {isMuted ? (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
          ) : (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
          )}
        </button>

        {type === 'video' && (
          <button 
            onClick={toggleVideo}
            className={`p-4 md:p-5 rounded-full transition-all ${isVideoOff ? 'bg-red-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 00-2 2z" /></svg>
          </button>
        )}

        <button 
          onClick={onClose}
          className="p-5 md:p-6 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg transform transition-transform hover:scale-110"
        >
          <svg className="w-8 h-8 rotate-[135deg]" fill="currentColor" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
        </button>
      </div>
    </div>
  );
};

export default CallView;
