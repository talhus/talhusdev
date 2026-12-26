export interface Project {
	name: string;
	url: string;
	liveUrl?: string;
	description: string;
	note: string;
}

export const projects: Project[] = [
	{
		name: 'foodeli',
		url: 'https://github.com/talhus/foodeli',
		liveUrl: 'https://foodeli.talhus.dev/',
		description: 'A modular-monolith food delivery and marketplace platform.',
		note: 'Go (Gin) modular monolith and Next.js App Router frontend. Uses the Transactional Outbox pattern (SELECT ... FOR UPDATE SKIP LOCKED) to relay PostgreSQL domain events to RabbitMQ and stream them to clients via Server-Sent Events, with int64 minor-unit accounting, Redis Lua sliding-window rate limiting, and TyrFintech hosted checkout + webhook integration.',
	},
	{
		name: 'tyr-fintech',
		url: 'https://github.com/talhus/tyr-fintech',
		liveUrl: 'https://tyraft.talhus.dev/',
		description: 'A multi-currency digital wallet and B2B payment gateway.',
		note: 'Go (Gin) backend with PostgreSQL (pgx) enforcing balanced double-entry bookkeeping and pessimistic SELECT ... FOR UPDATE row locks. Includes HTTP Idempotency-Key caching, AES-256-GCM field-level encryption for card data, Redis rate limiting, and a durable RabbitMQ webhook dispatcher with exponential backoff and a dead-letter queue.',
	},
	{
		name: 'taskflow',
		url: 'https://github.com/talhus/taskflow',
		description: 'A clean-architecture task and workspace management platform.',
		note: 'Go (Gin) REST API paired with a React 19 frontend and PostgreSQL 16 (pgx/v5, golang-migrate). Implements workspace-scoped multi-tier RBAC (owner, member, viewer) and short-lived JWT access tokens backed by HttpOnly cookie refresh token rotation.',
	},
];
