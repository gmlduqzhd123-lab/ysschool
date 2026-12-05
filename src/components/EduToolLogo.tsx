'use client';

import React, { useId } from 'react';
import type { EduToolItem } from '@/data/eduToolsData';

interface EduToolLogoProps {
  tool: EduToolItem;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * 27개 에듀테크별 공식 대표 로고 고화질 벡터 SVG 렌더러
 * 외부 파비콘 핫링크 차단(CORS/403)과 복수 렌더링 시 SVG gradient ID 충돌을 100% 방지합니다.
 */
function BrandVectorIcon({ id, uid }: { id: string; uid: string }) {
  const gradId = `${id}-grad-${uid}`;

  switch (id) {
    case 'jajakjakjak':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <path d="M14 34L19 32.5L31.5 20L28 16.5L15.5 29L14 34Z" fill="#FFFFFF" />
          <path
            d="M33 18.5L30.5 16L32.5 14C33.3 13.2 34.7 13.2 35.5 14L36 14.5C36.8 15.3 36.8 16.7 36 17.5L33 18.5Z"
            fill="#93C5FD"
          />
          <circle cx="18" cy="30" r="1.5" fill="#1D4ED8" />
          <path d="M13 37H35" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2563EB" />
              <stop offset="1" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'bookk':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <path
            d="M24 18C21 15 14 15.5 12 16V33C14 32.5 21 32 24 35C27 32 34 32.5 36 33V16C34 15.5 27 15 24 18Z"
            fill="#FFFFFF"
          />
          <path d="M24 18V35" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M16 21H20M16 25H20M28 21H32M28 25H32"
            stroke="#10B981"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10B981" />
              <stop offset="1" stopColor="#047857" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'cread':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <rect x="12" y="13" width="24" height="22" rx="4" fill="#FFFFFF" />
          <path d="M17 19H31M17 24H27M17 29H23" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <circle cx="31" cy="27" r="5" fill="#38BDF8" />
          <path
            d="M29 27L30.5 28.5L33.5 25.5"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0284C7" />
              <stop offset="1" stopColor="#0369A1" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'tooning':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <path
            d="M12 22C12 16.5 17.4 12 24 12C30.6 12 36 16.5 36 22C36 27.5 30.6 32 24 32C22.2 32 20.5 31.6 19 30.9L13 33L14.4 28.4C12.9 26.6 12 24.4 12 22Z"
            fill="#FFFFFF"
          />
          <circle cx="20" cy="21" r="2" fill="#7E22CE" />
          <circle cx="28" cy="21" r="2" fill="#7E22CE" />
          <path d="M21 25C22 26.5 26 26.5 27 25" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A855F7" />
              <stop offset="1" stopColor="#7E22CE" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'canva':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <circle cx="24" cy="24" r="14" fill="#00C4CC" />
          <path
            d="M29.5 18C28 16.8 26.2 16 24 16C19.5 16 16 19.5 16 24C16 28.5 19.5 32 24 32C26.5 32 28.2 31.2 29.5 30"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="29" cy="24" r="2.2" fill="#FFFFFF" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00C4CC" />
              <stop offset="1" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'chatgpt':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill="#10A37F" />
          <g
            transform="translate(11, 11) scale(1.08)"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            <path d="M12 2C8.7 2 6 4.7 6 8V9C4.3 9.5 3 11 3 12.8C3 14.8 4.3 16.4 6.1 16.9C6.2 18.7 7.7 20.2 9.5 20.7C10.2 21.5 11.1 22 12.1 22C15.4 22 18.1 19.3 18.1 16V15C19.8 14.5 21.1 13 21.1 11.2C21.1 9.2 19.8 7.6 18 7.1C17.9 5.3 16.4 3.8 14.6 3.3C13.9 2.5 13 2 12 2Z" />
            <path d="M12 8V16M8.5 10L15.5 14M8.5 14L15.5 10" />
          </g>
        </svg>
      );

    case 'notebooklm':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <path
            d="M12 31C12 22.7 17.4 16 24 16C30.6 16 36 22.7 36 31"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M16.5 31C16.5 25.5 19.9 21 24 21C28.1 21 31.5 25.5 31.5 31"
            stroke="#93C5FD"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="24" cy="31" r="3.2" fill="#FFFFFF" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2563EB" />
              <stop offset="1" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'gemini':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <path
            d="M24 10C24.8 18.2 29.8 23.2 38 24C29.8 24.8 24.8 29.8 24 38C23.2 29.8 18.2 24.8 10 24C18.2 23.2 23.2 18.2 24 10Z"
            fill="#FFFFFF"
          />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4285F4" />
              <stop offset="0.55" stopColor="#7C3AED" />
              <stop offset="1" stopColor="#EC4899" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'perplexity':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <path
            d="M24 11V37M14 19H34M16 14L24 22L32 14M16 34L24 26L32 34"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="16" y="19" width="16" height="10" rx="2" stroke="#99F6E4" strokeWidth="2" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0F766E" />
              <stop offset="1" stopColor="#134E4A" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'gamma':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <rect x="11" y="14" width="26" height="18" rx="3.5" fill="#FFFFFF" />
          <rect x="15" y="18" width="10" height="4" rx="1.5" fill="#7C3AED" />
          <rect x="15" y="24" width="18" height="2.5" rx="1.2" fill="#C4B5FD" />
          <path d="M18 35H30" stroke="#DDD6FE" strokeWidth="2.8" strokeLinecap="round" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'suno':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <path
            d="M21 31V16L34 13.5V28.5"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="31.5" r="3.8" fill="#FFFFFF" />
          <circle cx="30.5" cy="28.5" r="3.8" fill="#FBCFE8" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EC4899" />
              <stop offset="1" stopColor="#F97316" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'teachable-machine':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <rect x="11" y="14" width="10" height="10" rx="2.5" fill="#FFFFFF" />
          <rect x="27" y="14" width="10" height="10" rx="2.5" fill="#A7F3D0" />
          <rect x="19" y="27" width="10" height="10" rx="2.5" fill="#FFFFFF" />
          <path
            d="M21 19H27M16 24L22 27M32 24L26 27"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10B981" />
              <stop offset="1" stopColor="#047857" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'clovanote':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <rect x="19" y="12" width="10" height="16" rx="5" fill="#FFFFFF" />
          <path
            d="M14 23C14 28.5 18.5 33 24 33C29.5 33 34 28.5 34 23"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path d="M24 33V37M19 37H29" stroke="#99F6E4" strokeWidth="2.6" strokeLinecap="round" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#14B8A6" />
              <stop offset="1" stopColor="#0F766E" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'padlet':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill="#FF5722" />
          <path
            d="M13 24C13 18 17.5 13 24 13C30.5 13 35 18 35 24C35 28 32 31.5 28 32.5L28 36L23 33L21 33C16 33 13 29 13 24Z"
            fill="#FFFFFF"
          />
          <path
            d="M20 23C20 21.3 21.3 20 23 20C24.7 20 26 21.3 26 23C26 24.7 24.7 26 23 26C21.3 26 20 24.7 20 23Z"
            fill="#FF5722"
          />
          <circle cx="28.5" cy="21.5" r="1.5" fill="#FF8A65" />
          <circle cx="17.5" cy="24.5" r="1.5" fill="#FF8A65" />
        </svg>
      );

    case 'classcard':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <rect x="18" y="11" width="18" height="24" rx="3" fill="#FFE4E6" transform="rotate(8 18 11)" />
          <rect x="13" y="15" width="18" height="24" rx="3" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.5" />
          <path d="M17 21H27M17 25H24" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
          <circle cx="26" cy="31" r="2.5" fill="#E11D48" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F43F5E" />
              <stop offset="1" stopColor="#BE123C" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'tkbell':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <path d="M24 12C20 12 16.5 15 16.5 19V26L14 29H34L31.5 26V19C31.5 15 28 12 24 12Z" fill="#FFFFFF" />
          <circle cx="24" cy="33.5" r="3" fill="#FFFFFF" />
          <path d="M24 9V12" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M20 21L23 24L28 18"
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FBBF24" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'wrtn':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <path
            d="M13 16L18 32L24 20L30 32L35 16"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="15" r="2.5" fill="#A5B4FC" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366F1" />
              <stop offset="1" stopColor="#4338CA" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'kahoot':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill="#46178F" />
          <text
            x="24"
            y="32"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="26"
            letterSpacing="-1"
          >
            K!
          </text>
        </svg>
      );

    case 'miricanvas':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill="#00D282" />
          <path
            d="M14 26C14 20 18 16 23 16C28 16 30 20 30 23C30 26 28 30 23 30C19 30 16 27 16 24C16 20 20 17 25 17C30 17 34 21 34 26"
            stroke="#FFFFFF"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'blooket':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <rect x="13" y="13" width="22" height="22" rx="5" fill="#FFFFFF" />
          <circle cx="19" cy="22" r="2.5" fill="#0284C7" />
          <circle cx="29" cy="22" r="2.5" fill="#0284C7" />
          <path d="M21 28C22.5 30 25.5 30 27 28" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#0284C7" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'notion':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill="#000000" />
          <path
            d="M15 14H31C32.1 14 33 14.9 33 16V32C33 33.1 32.1 34 31 34H15C13.9 34 13 33.1 13 32V16C13 14.9 13.9 14 15 14Z"
            fill="#FFFFFF"
          />
          <path d="M17 17L22 17.5V30.5L18.5 31V19L27 31H30V17.5L25 17V28.5L17 17Z" fill="#000000" />
        </svg>
      );

    case 'quizlet':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill="#4257B2" />
          <circle cx="23" cy="23" r="10" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M28 28L34 34" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="23" cy="23" r="3.5" fill="#38BDF8" />
        </svg>
      );

    case 'gimkit':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
          <circle cx="24" cy="24" r="13" stroke="#FFFFFF" strokeWidth="3" fill="#059669" />
          <text
            x="24"
            y="30"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="18"
          >
            G
          </text>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34D399" />
              <stop offset="1" stopColor="#059669" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'entry':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill="#00B050" />
          <rect x="14" y="14" width="20" height="20" rx="4" fill="#FFFFFF" />
          <path d="M21 14C21 12.3 22.3 11 24 11C25.7 11 27 12.3 27 14" stroke="#00B050" strokeWidth="3" strokeLinecap="round" />
          <path d="M34 21C35.7 21 37 22.3 37 24C37 25.7 35.7 27 34 27" stroke="#00B050" strokeWidth="3" strokeLinecap="round" />
          <circle cx="20" cy="23" r="2" fill="#00B050" />
          <circle cx="28" cy="23" r="2" fill="#00B050" />
          <path d="M22 27C23 28.5 25 28.5 26 27" stroke="#00B050" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'clovadubbing':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill="#03C75A" />
          <path d="M21 17L16 21H13C12.4 21 12 21.4 12 22V26C12 26.6 12.4 27 13 27H16L21 31V17Z" fill="#FFFFFF" />
          <path
            d="M25 19C27 20.5 28 22.2 28 24C28 25.8 27 27.5 25 29M28.5 15C31.5 17.5 33 20.6 33 24C33 27.4 31.5 30.5 28.5 33"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'google-classroom':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill="#F9AB00" />
          <rect x="9" y="9" width="30" height="30" rx="4" fill="#0F9D58" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="24" cy="20" r="3.5" fill="#FFFFFF" />
          <path d="M17 30C17 26.5 20.5 25 24 25C27.5 25 31 26.5 31 30" fill="#FFFFFF" />
          <circle cx="17.5" cy="22" r="2.5" fill="#FDD663" />
          <path d="M12.5 29C12.5 26.5 15 25.5 17.5 25.5" stroke="#FDD663" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="30.5" cy="22" r="2.5" fill="#FDD663" />
          <path d="M35.5 29C35.5 26.5 33 25.5 30.5 25.5" stroke="#FDD663" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'nearpod':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <rect width="48" height="48" rx="12" fill="#007AFF" />
          <path d="M24 13L34 18.5V30L24 35.5L14 30V18.5L24 13Z" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M19 21V28L28 21V28" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    default:
      return null;
  }
}

export default function EduToolLogo({
  tool,
  className = '',
  size = 'md',
}: EduToolLogoProps) {
  const uid = useId().replace(/:/g, '');

  const containerSizes = {
    sm: 'w-9 h-9 rounded-xl p-0.5',
    md: 'w-12 h-12 rounded-2xl p-1',
    lg: 'w-14 h-14 rounded-2xl p-1.5',
  };

  return (
    <div
      className={`relative flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md transition-all duration-200 shrink-0 overflow-hidden group-hover:scale-105 ${containerSizes[size]} ${className}`}
      title={`${tool.name} 로고`}
    >
      <div className="w-full h-full flex items-center justify-center">
        <BrandVectorIcon id={tool.id} uid={uid} />
      </div>
    </div>
  );
}
