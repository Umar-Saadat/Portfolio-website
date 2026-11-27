import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractRepoLanguages,
  filterProjectsByCategory,
  filterSkillCategories,
  formatContactDraft,
  formatShortDate,
  prepareGitHubRepos,
  validateContactForm,
  type GitHubRepoItem,
} from './portfolioLogic';
import { PORTFOLIO_PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';

test('validateContactForm rejects empty and malformed inputs accurately', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Too short',
  });

  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);
});

test('validateContactForm accepts complete valid contact inquiry', () => {
  const validResult = validateContactForm({
    name: 'Ayesha Khan',
    email: 'ayesha@example.com',
    subject: 'AI Chatbot Project',
    message: 'We need a custom multilingual RAG chatbot built with Python and FastAPI.',
  });

  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('formatContactDraft produces structured copy-ready message', () => {
  const draft = formatContactDraft({
    name: 'Bilal',
    email: 'bilal@example.com',
    subject: 'Python Automation',
    message: 'Looking for an n8n + Python workflow.',
  });

  assert.match(draft, /^Subject: Python Automation/m);
  assert.match(draft, /^From: Bilal <bilal@example\.com>/m);
  assert.match(draft, /Looking for an n8n \+ Python workflow\.$/m);
});

test('filterProjectsByCategory returns all 8 projects and filters subsets accurately', () => {
  const all = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'all');
  assert.equal(all.length, 8);

  const aiEngineering = filterProjectsByCategory(
    PORTFOLIO_PROJECTS,
    'ai-engineering'
  );
  assert.equal(aiEngineering.length, 4);
  assert.ok(aiEngineering.some((p) => p.id === 'sehat-ai'));

  const cpp = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'cpp-graphics');
  assert.equal(cpp.length, 1);
  assert.equal(cpp[0].id, '2d-car-racing-game');
});

test('filterSkillCategories isolates requested skill domain without losing entries', () => {
  assert.equal(filterSkillCategories(SKILL_CATEGORIES, 'all').length, 4);
  const aiEng = filterSkillCategories(SKILL_CATEGORIES, 'ai-engineering');
  assert.equal(aiEng.length, 1);
  assert.ok(aiEng[0].skills.includes('LangGraph'));
  assert.ok(aiEng[0].skills.includes('n8n Automation'));
});

test('prepareGitHubRepos excludes forks, filters by language, and sorts properly', () => {
  const sample: GitHubRepoItem[] = [
    {
      id: 1,
      name: 'Cyber-Gaurd-ML',
      description: null,
      language: 'Python',
      stargazers_count: 0,
      html_url: 'https://github.com/Umar-Saadat/Cyber-Gaurd-ML',
      updated_at: '2026-11-22T07:02:20Z',
      pushed_at: '2026-11-22T07:02:16Z',
      fork: false,
    },
    {
      id: 2,
      name: '2D-Car-Racing-Game',
      description: 'OpenGL game',
      language: 'C++',
      stargazers_count: 2,
      html_url: 'https://github.com/Umar-Saadat/2D-Car-Racing-Game',
      updated_at: '2025-10-07T19:09:36Z',
      pushed_at: '2025-10-07T19:09:36Z',
      fork: false,
    },
    {
      id: 3,
      name: 'forked-repo',
      description: 'Fork',
      language: 'Python',
      stargazers_count: 99,
      html_url: 'https://github.com/Umar-Saadat/forked-repo',
      updated_at: '2026-11-25T00:00:00Z',
      pushed_at: '2026-11-25T00:00:00Z',
      fork: true,
    },
  ];

  const byUpdated = prepareGitHubRepos(sample, 'updated', 'all');
  assert.equal(byUpdated.length, 2);
  assert.equal(byUpdated[0].name, 'Cyber-Gaurd-ML');

  const byStars = prepareGitHubRepos(sample, 'stars', 'all');
  assert.equal(byStars[0].name, '2D-Car-Racing-Game');

  const onlyCpp = prepareGitHubRepos(sample, 'updated', 'C++');
  assert.equal(onlyCpp.length, 1);
  assert.equal(onlyCpp[0].name, '2D-Car-Racing-Game');

  assert.deepEqual(extractRepoLanguages(sample), ['C++', 'Python']);
});

test('formatShortDate formats valid ISO dates and guards invalid inputs', () => {
  assert.equal(formatShortDate('2026-11-22T07:02:16Z'), 'Nov 22, 2026');
  assert.equal(formatShortDate('not-a-date'), 'Unknown date');
});
