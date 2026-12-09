/**
 * Illustrative Phase 1 platform blueprint metadata.
 * Note: All descriptions and workflow stages below are design-planning placeholders
 * and do not represent live organizations or actual food donations.
 */

export const USER_ROLES = [
  {
    id: 'donor',
    label: 'Food Donor',
    shortLabel: 'Donor',
    route: '/donor',
    audience: 'Restaurants, bakeries, supermarkets & event organizers',
    summary:
      'Publish surplus edible food in under a minute with category, quantity, prep time, pickup window, and location.',
    plannedCapabilities: [
      'Donor registration & kitchen profile setup',
      'Guided food donation listing form',
      'Live pickup window & handoff tracking',
    ],
    accentTone: 'forest',
  },
  {
    id: 'ngo',
    label: 'NGO Partner',
    shortLabel: 'NGO',
    route: '/ngo',
    audience: 'Community pantries, shelters & food rescue organizations',
    summary:
      'Discover nearby surplus listings, verify preparation freshness and pickup windows, and submit collection requests.',
    plannedCapabilities: [
      'Category & urgency-filtered donation feed',
      'Preparation time & portion verification',
      'One-step pickup request & receipt confirmation',
    ],
    accentTone: 'sage',
  },
  {
    id: 'volunteer',
    label: 'Volunteer Courier',
    shortLabel: 'Volunteer',
    route: '/volunteer',
    audience: 'Community drivers & last-mile pickup volunteers',
    summary:
      'Accept open donor-to-NGO transport tasks and update delivery milestones cleanly from mobile.',
    plannedCapabilities: [
      'Open pickup queue with clear route pairs',
      'Single-tap pickup acceptance',
      'Step-by-step delivery status updates',
    ],
    accentTone: 'orange',
  },
  {
    id: 'admin',
    label: 'Administrator',
    shortLabel: 'Admin',
    route: '/admin',
    audience: 'Platform operations & safety coordinators',
    summary:
      'Maintain oversight across users, active donation lifecycles, and time-sensitive pickup exceptions.',
    plannedCapabilities: [
      'Role & organization directory overview',
      'Platform-wide donation lifecycle tracking',
      'Expiring window & unassigned task alerts',
    ],
    accentTone: 'neutral',
  },
];

export const LIFECYCLE_STAGES = [
  {
    step: '01',
    name: 'Listed',
    owner: 'Food Donor',
    detail: 'Surplus food logged with category, quantity, prep time, pickup window & location.',
  },
  {
    step: '02',
    name: 'Requested',
    owner: 'NGO',
    detail: 'Verified organization reviews freshness details and reserves the donation.',
  },
  {
    step: '03',
    name: 'Assigned',
    owner: 'Volunteer',
    detail: 'Volunteer claims the pickup window and confirms donor-to-NGO route.',
  },
  {
    step: '04',
    name: 'In Transit',
    owner: 'Volunteer',
    detail: 'Pickup collected and live delivery milestone updated en route.',
  },
  {
    step: '05',
    name: 'Delivered',
    owner: 'NGO & Admin',
    detail: 'Drop-off confirmed and logged in platform redistribution activity.',
  },
];

export const DESIGN_SYSTEM_SWATCHES = [
  { name: 'Deep Forest', hex: '#1B4332', role: 'Primary brand & actions' },
  { name: 'Sage Green', hex: '#52796F', role: 'Supporting UI & calm accents' },
  { name: 'Warm Cream', hex: '#FAF7F0', role: 'Accessible editorial canvas' },
  { name: 'Soft Orange', hex: '#E76F51', role: 'Urgency & pickup windows' },
];

export const DOCS_ROADMAP = [
  { code: '01', title: 'UX Research & Framing', file: 'docs/01-research.md', status: 'Drafted' },
  { code: '02', title: 'Illustrative Personas', file: 'docs/02-personas.md', status: 'Drafted' },
  { code: '03', title: 'User Journeys & Flows', file: 'docs/03-user-journeys.md', status: 'Drafted' },
  { code: '04', title: 'Wireframes & IA', file: 'docs/04-wireframes.md', status: 'Drafted' },
  { code: '05', title: 'Design System Tokens', file: 'docs/05-design-system.md', status: 'Active' },
  { code: '06', title: 'Case Study & Phase Log', file: 'docs/06-case-study.md', status: 'Ongoing' },
];
