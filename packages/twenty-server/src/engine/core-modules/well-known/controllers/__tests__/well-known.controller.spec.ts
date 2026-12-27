import { type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';

import request from 'supertest';

import { validate } from 'src/engine/core-modules/twenty-config/config-variables';
import { TwentyConfigService } from 'src/engine/core-modules/twenty-config/twenty-config.service';
import { WellKnownController } from 'src/engine/core-modules/well-known/controllers/well-known.controller';

const PATH = '/.well-known/apple-app-site-association';

const APP_SITE_ASSOCIATION = {
  applinks: {
    details: [
      {
        appIDs: ['TEAMID1234.com.example.app'],
        components: [{ '/': '/page/*', '?': { task: '?*' } }],
      },
    ],
  },
};

describe('WellKnownController', () => {
  let app: INestApplication;
  let configValue: unknown;

  beforeEach(async () => {
    jest.useRealTimers();
    configValue = undefined;

    const testingModule = await Test.createTestingModule({
      controllers: [WellKnownController],
      providers: [
        {
          provide: TwentyConfigService,
          useValue: { get: () => configValue },
        },
      ],
    }).compile();

    app = testingModule.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('should serve the configured association file as JSON, without a redirect', async () => {
    configValue = validate({
      ...process.env,
      APPLE_APP_SITE_ASSOCIATION: JSON.stringify(APP_SITE_ASSOCIATION),
    }).APPLE_APP_SITE_ASSOCIATION;

    const response = await request(app.getHttpServer()).get(PATH);

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/^application\/json/);
    expect(response.body).toEqual(APP_SITE_ASSOCIATION);
  });

  it('should not serve an association file when none is configured', async () => {
    const response = await request(app.getHttpServer()).get(PATH);

    expect(response.status).toBe(404);
  });
});
