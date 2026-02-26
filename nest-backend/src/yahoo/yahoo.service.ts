import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class YahooService {
  private clientId: string;
  private clientSecret: string;
  private baseUrl = 'https://fantasysports.yahooapis.com/fantasy/v2';

  constructor(private config: ConfigService) {
    this.clientId = this.config.get('YAHOO_CLIENT_ID') || '';
    this.clientSecret = this.config.get('YAHOO_CLIENT_SECRET') || '';
  }

  async getLeagueInfo(accessToken: string, leagueKey: string) {
    const res = await axios.get(
      `${this.baseUrl}/league/${leagueKey}?format=json`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
    return res.data;
  }

  async getRoster(accessToken: string, teamKey: string) {
    const res = await axios.get(
      `${this.baseUrl}/team/${teamKey}/roster?format=json`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
    return res.data;
  }

  async getMatchups(accessToken: string, leagueKey: string, week: number) {
    const res = await axios.get(
      `${this.baseUrl}/league/${leagueKey}/scoreboard;week=${week}?format=json`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
    return res.data;
  }

  async getAvailablePlayers(accessToken: string, leagueKey: string) {
    const res = await axios.get(
      `${this.baseUrl}/league/${leagueKey}/players;status=A?format=json`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
    return res.data;
  }
}
