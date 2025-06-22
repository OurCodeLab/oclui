import React, { useEffect, useRef } from 'react';

export interface InfiniteScrollProps {
  onLoadMore: () => void;
  hasMore: boolean;
  children: React.ReactNode;
}

export const InfiniteScroll: React.FC<InfiniteScrollProps> = ({ onLoadMore, hasMore, children }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!hasMore) return;
    const handleScroll = () => {
      if (!ref.current) return;
      const { scrollTop, scrollHeight, clientHeight } = ref.current;
      if (scrollTop + clientHeight >= scrollHeight - 10) {
        onLoadMore();
      }
    };
    const node = ref.current;
    node?.addEventListener('scroll', handleScroll);
    return () => node?.removeEventListener('scroll', handleScroll);
  }, [hasMore, onLoadMore]);
  return (
    <div ref={ref} className="oclui-infinite-scroll" style={{ overflowY: 'auto', maxHeight: 400 }}>
      {children}
      {hasMore && <div className="oclui-infinite-scroll-loading">Loading...</div>}
    </div>
  );
};
