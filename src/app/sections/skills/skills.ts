import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/i18n/language.service';

interface Skill {
  name: string;
  iconSrc: string;
}

const ICON_FOLDER = '/assets/icon/skillset';

@Component({
  selector: 'app-skills',
  imports: [RouterLink],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly languageService = inject(LanguageService);

  protected readonly skills: readonly Skill[] = [
    { name: 'Angular', iconSrc: `${ICON_FOLDER}/angular.svg` },
    { name: 'TypeScript', iconSrc: `${ICON_FOLDER}/ts.svg` },
    { name: 'JavaScript', iconSrc: `${ICON_FOLDER}/js.svg` },
    { name: 'HTML', iconSrc: `${ICON_FOLDER}/html.svg` },
    { name: 'CSS', iconSrc: `${ICON_FOLDER}/css.svg` },
    { name: 'Firebase', iconSrc: `${ICON_FOLDER}/firebase.svg` },
    { name: 'Supabase', iconSrc: `${ICON_FOLDER}/supabase.svg` },
    { name: 'PostgreSQL', iconSrc: `${ICON_FOLDER}/postgresql.svg` },
    { name: 'SQL', iconSrc: `${ICON_FOLDER}/sql.svg` },
    { name: 'Docker', iconSrc: `${ICON_FOLDER}/docker.svg` },
    { name: 'Cloud', iconSrc: `${ICON_FOLDER}/cloud.svg` },
    { name: 'CI/CD', iconSrc: `${ICON_FOLDER}/cicd.svg` },
    { name: 'Shell', iconSrc: `${ICON_FOLDER}/shell.svg` },
    { name: 'Git', iconSrc: `${ICON_FOLDER}/git.svg` },
    { name: 'REST-API', iconSrc: `${ICON_FOLDER}/rest_api.svg` },
    { name: 'Scrum', iconSrc: `${ICON_FOLDER}/scrum.svg` },
  ];
}
