'use client';
import React, { useEffect, useRef, useState } from 'react'
import Webcam from 'react-webcam'
import {load as loadCocoSsd} from '@tensorflow-models/coco-ssd'
import * as tf from '@tensorflow/tfjs';
import { renderPredictions } from '@/utils/render-predictions';

const ObjectDetection = () => {
    const [isLoading, setIsLoading] = useState(true);
    const webcamRef = useRef(null);
    const canvasRef = useRef(null);

    let detectInterval;

    const runCoco = async () => {
        setIsLoading(true);
        const net = await loadCocoSsd();
        setIsLoading(false);
        detectInterval = setInterval(()=>{
            runObjectDetection(net);
        },10)
      }

      const runObjectDetection = async(net)=>{
       if(canvasRef.current && webcamRef.current !== null && webcamRef.current.video?.readyState === 4){
        const video = webcamRef.current.video;
        canvasRef.current.width = video.videoWidth;
        canvasRef.current.height = video.videoHeight;

        // find detected objects
        const detectedObjects = await net.detect(video,undefined,0.6);
        // console.log(detectedObject);
        const context = canvasRef.current.getContext('2d');
        renderPredictions(detectedObjects,context)
       }
      }

    const showMyVideo = () =>{
        if(webcamRef.current !== null && webcamRef.current.video?.readyState === 4){
            const video = webcamRef.current.video;
            const videoWidth = video.videoWidth;
            const videoHeight = video.videoHeight;
            
            webcamRef.current.video.width = videoWidth;
            webcamRef.current.video.height = videoHeight;
        } 
    }

    useEffect(() => {
        runCoco();
        showMyVideo();
    }, []);

  return (
    <div className='mt-8'>
      { 
      isLoading ? <div className='gradient'>Loading AI model...</div> : <div className='relative flex justify-center items-center gradient p-1.5 rounded-md'>
            {/* webcam */}
            <Webcam ref={webcamRef} className='rounded-md w-full lg:h-[720px]' muted />
            {/* canvas */}
            <canvas ref={canvasRef} className='absolute top-0 left-0 z-99999 rounded-md w-full lg:h-[720px]' />
        </div>}
    </div>
  )
}

export default ObjectDetection