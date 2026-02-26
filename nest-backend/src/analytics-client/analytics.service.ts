import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AnalyticsService {
  private baseUrl = process.env.ANALYTICS_BASE_URL || 'http://analytics:8000';

  async rebuildProjections(leagueId: string) {
    const res = await axios.post(`${this.baseUrl}/projections/rebuild`, {
      leagueId,
    });
    return res.data;
  }

  async simulateMatchup(leagueId: string, week: number) {
    const res = await axios.post(`${this.baseUrl}/simulation/run`, {
      leagueId,
      week,
    });
    return res.data;
  }

  async evaluateTrade(payload: {
    leagueId: string;
    teamId: string;
    sendPlayerIds: number[];
    receivePlayerIds: number[];
  }) {
    const res = await axios.post(`${this.baseUrl}/trades/evaluate`, payload);
    return res.data;
  }

  async ingestMlbDaily(date?: string) {
    const res = await axios.post(`${this.baseUrl}/ingest/mlb`, { date });
    return res.data;
  }

  async ingestRetrosheet(directory: string, seasons?: number[]) {
    const res = await axios.post(`${this.baseUrl}/ingest/retrosheet`, {
      directory,
      seasons,
    });
    return res.data;
  }
}
