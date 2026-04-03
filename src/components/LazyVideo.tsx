import React, { forwardRef, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

interface LazyVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
}

export const LazyVideo = forwardRef<HTMLVideoElement, LazyVideoProps>(
  ({ src, className, ...props }, forwardedRef) => {
    const { ref: inViewRef, inView } = useInView({
      triggerOnce: true,
      rootMargin: '200px 0px',
    });

    const setRefs = (element: HTMLVideoElement | null) => {
      inViewRef(element);
      if (typeof forwardedRef === 'function') {
        forwardedRef(element);
      } else if (forwardedRef) {
        forwardedRef.current = element;
      }
    };

    return (
      <video
        ref={setRefs}
        className={className || "w-full h-full object-cover"}
        {...props}
        {...(inView ? { src } : {})}
      />
    );
  }
);

LazyVideo.displayName = 'LazyVideo';
