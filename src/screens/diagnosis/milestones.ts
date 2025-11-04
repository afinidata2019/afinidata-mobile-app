import a from '../../../json/0-5-esp.json';
import a1 from '../../../json/6-11-esp.json';
import a2 from '../../../json/12-17-esp.json';
import a3 from '../../../json/18-23-esp.json';
import a4 from '../../../json/24-29-esp.json';
import a5 from '../../../json/30-35-esp.json';
import stageList from '../../../json/stages-esp.json';
import { AreaI, ProgressDataI, ProgressI } from '../../interfaces/intances.interface';

type Milestone = {
  completed: boolean;
  area: number;
};

// Define the stages in an array of objects for easy management.
const milestoneStages = [
  { minAge: 0, maxAge: 5, data: a },
  { minAge: 6, maxAge: 11, data: a1 },
  { minAge: 12, maxAge: 17, data: a2 },
  { minAge: 18, maxAge: 23, data: a3 },
  { minAge: 24, maxAge: 29, data: a4 },
  { minAge: 30, maxAge: 35, data: a5 },
];

export const areaList: AreaI[] = [
  { id: 1, name: 'Cognitivo', image_url: require('../../../assets/activity-areas/cognitivo.png') },
  { id: 2, name: 'Motor', image_url: require('../../../assets/activity-areas/motor.png') },
  {
    id: 3,
    name: 'Socio emocional',
    image_url: require('../../../assets/activity-areas/socio-emocional.png'),
  },
];

export function convertMilestonesToProgressData(milestones: Milestone[]): ProgressI[] {
  const areaMap = new Map<number, AreaI>();
  areaList.forEach((area) => areaMap.set(area.id, area));
  console.log('???????????????????????');
  console.log(areaList);

  const grouped = new Map<number, Milestone[]>();
  milestones.forEach((m) => {
    if (!grouped.has(m.area)) grouped.set(m.area, []);
    grouped.get(m.area)!.push(m);
  });

  const progress: ProgressI[] = [];

  grouped.forEach((milestones, areaId) => {
    const area = areaMap.get(areaId);
    if (!area) return;

    const area_total = milestones.length;
    const completed = milestones.filter((m) => m.completed).length;
    const percentage = Math.round((completed / area_total) * 100);

    progress.push({
      area,
      area_total,
      completed,
      percentage,
      color: percentage === 100 ? 'green' : percentage >= 50 ? 'orange' : 'red',
    });
  });

  return progress;
}

/**
 * Returns the appropriate JSON milestone data based on the child's age in months.
 * @param age The age of the child in months.
 * @returns The corresponding JSON object or null if the age is out of range.
 */
export function getMilestoneStage(age: number): any | null {
  // Find the first stage where the age fits between minAge and maxAge.
  const stage = milestoneStages.find((s) => age >= s.minAge && age <= s.maxAge);

  // If a matching stage is found, return its data. Otherwise, return null.
  return stage ? stage.data : null;
}

export function getStageInfo(age: number): any | null {
  // Find the first stage where the age fits between minAge and maxAge.
  const stage = stageList.find((s) => age >= s.Minimum && age <= s.Maximum);

  // If a matching stage is found, return its data. Otherwise, return null.
  return stage ? stage : null;
}
