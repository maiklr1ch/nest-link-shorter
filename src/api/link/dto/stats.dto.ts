import type { Link } from "generated/prisma"
import type { City, UserAgent } from "../interfaces/link.interface"

export class StatsResponse implements Link {
  id: string
  originalUrl: string
  shortenUrl: string
  userAgents: UserAgent[]
  cities: City[]
  totalClicks: number
  userId: string
  createdAt: Date
  updatedAt: Date
}