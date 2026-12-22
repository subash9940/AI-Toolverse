import { useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS } from '../utils/constants';
import { toolById } from '../data/tools';

function readStoredBookmarks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Keep only valid IDs that still exist in our centralized dataset
    return [...new Set(parsed.filter((id) => typeof id === 'string' && Boolean(toolById[id])))];
  } catch {
    return [];
  }
}

export function useBookmarks(onNotify) {
  const [bookmarkIds, setBookmarkIds] = useState(readStoredBookmarks);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarkIds));
    } catch {
      // Ignore storage quota / privacy mode errors gracefully
    }
  }, [bookmarkIds]);

  const isBookmarked = useCallback((id) => bookmarkIds.includes(id), [bookmarkIds]);

  const toggleBookmark = useCallback(
    (id) => {
      const toolName = toolById[id]?.name || 'Tool';
      setBookmarkIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
        if (onNotify) {
          onNotify(
            exists ? `Removed ${toolName} from bookmarks` : `Saved ${toolName} to bookmarks`,
            exists ? 'removed' : 'saved'
          );
        }
        return next;
      });
    },
    [onNotify]
  );

  const removeBookmark = useCallback(
    (id) => {
      const toolName = toolById[id]?.name || 'Tool';
      setBookmarkIds((prev) => {
        if (!prev.includes(id)) return prev;
        if (onNotify) {
          onNotify(`Removed ${toolName} from bookmarks`, 'removed');
        }
        return prev.filter((item) => item !== id);
      });
    },
    [onNotify]
  );

  const clearBookmarks = useCallback(() => {
    setBookmarkIds([]);
    if (onNotify) {
      onNotify('Cleared all saved bookmarks', 'info');
    }
  }, [onNotify]);

  return {
    bookmarkIds,
    isBookmarked,
    toggleBookmark,
    removeBookmark,
    clearBookmarks,
    bookmarkCount: bookmarkIds.length,
  };
}
