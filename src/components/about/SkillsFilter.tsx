'use client';

import React, { useMemo, useState } from 'react';
import {
  SKILLS,
  SKILL_CATEGORIES,
  SKILL_FILTER_TABS,
} from '@/data/skills';
import { SvgIcon } from '@/components/ui/SvgIcon';
import type { Locale, SkillCategoryKey } from '@/types/portfolio';

interface SkillsFilterProps {
  locale: Locale;
}

export function SkillsFilter({ locale }: SkillsFilterProps) {
  const [selected, setSelected] = useState<SkillCategoryKey>('All');
  const tabs = SKILL_FILTER_TABS[locale];

  const counts = useMemo(() => {
    const map: Record<SkillCategoryKey, number> = {
      All: SKILLS.length,
      Main: 0,
      Frontend: 0,
      Backend: 0,
      Database: 0,
      Tools: 0,
    };
    (Object.keys(SKILL_CATEGORIES) as SkillCategoryKey[]).forEach((key) => {
      if (key === 'All') return;
      const list = SKILL_CATEGORIES[key];
      map[key] = list
        ? SKILLS.filter((s) => list.includes(s.name)).length
        : SKILLS.length;
    });
    return map;
  }, []);

  const visibleSkills = useMemo(() => {
    const allowed = SKILL_CATEGORIES[selected];
    if (!allowed) return SKILLS;
    return SKILLS.filter((skill) => allowed.includes(skill.name));
  }, [selected]);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
        {tabs.map((tab) => {
          const active = selected === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(tab.key)}
              className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                active
                  ? ''
                  : 'border border-neutral-300 text-neutral-600 hover:border-neutral-400 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-400 dark:hover:border-neutral-500 dark:hover:bg-neutral-800'
              }`}
              style={
                active
                  ? { backgroundColor: '#a62e38', color: '#fff', border: 0 }
                  : undefined
              }
            >
              {tab.label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-xs font-semibold ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-neutral-200 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300'
                }`}
              >
                {counts[tab.key]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2.5">
        {visibleSkills.map((skill) => (
          <div
            key={skill.name}
            data-skill={skill.name}
            className="transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2 rounded-full border border-neutral-300 bg-neutral-100 px-4 py-2 shadow-sm dark:border-neutral-700 dark:bg-neutral-800">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center [&>svg]:h-5 [&>svg]:w-5 ${skill.colorClass}`}
              >
                <SvgIcon icon={skill.svg} width={20} height={20} />
              </span>
              <span className="text-sm whitespace-nowrap text-neutral-800 dark:text-neutral-200">
                {skill.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
