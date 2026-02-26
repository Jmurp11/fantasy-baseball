import { Controller, Get, Post, Param, Body } from '@nestjs/common';

@Controller('copilot')
export class CopilotController {
  @Post(':leagueId/ask')
  ask(
    @Param('leagueId') leagueId: string,
    @Body('question') question: string,
  ) {
    return {
      answer:
        'Copilot is not yet configured. This feature will use an LLM to answer fantasy baseball questions.',
    };
  }

  @Get(':leagueId/recommendations')
  getRecommendations(@Param('leagueId') leagueId: string) {
    return [];
  }
}
