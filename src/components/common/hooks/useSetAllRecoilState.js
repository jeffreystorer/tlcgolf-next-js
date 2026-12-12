'use client';
import { useEffect } from 'react';
import { useSetRecoilState } from 'recoil';
import { get } from '@/components/common/utils';
import * as state from '@/store';

export default function useSetAllRecoilState() {
  const setCourse = useSetRecoilState(state.course);
  const setGroup = useSetRecoilState(state.group);
  const setTeesSelected = useSetRecoilState(state.teesSelected);
  const setCaptains = useSetRecoilState(state.captains);
  const setBets = useSetRecoilState(state.bets);
  const setFoundGolfer = useSetRecoilState(state.foundGolfer);
  const setGroups = useSetRecoilState(state.groups);
  const setAllPlayersInTable = useSetRecoilState(state.allPlayersInTable);
  const setCourseData = useSetRecoilState(state.courseData);

  const course = get('course') ? get('course') : '';
  const group = get('group') ? get('group') : '';
  const teesSelected = get('teesSelected') ? get('teesSelected') : '';
  const captains = get('captains');
  const bets = get('bets');
  const foundGolfer = get('foundGolfer');
  const groups = get('groups');
  const allPlayersInTable = get('allPlayersInTable');
  const courseData = get('courseData');

  useEffect(() => {
    setCourse(course);
    setGroup(group);
    setTeesSelected(teesSelected);
    setCaptains(captains);
    setBets(bets);
    setFoundGolfer(foundGolfer);
    setGroups(groups);
    setAllPlayersInTable(allPlayersInTable);
    setCourseData(courseData);
  }, [
    setCourse,
    course,
    setGroup,
    group,
    setTeesSelected,
    teesSelected,
    setCaptains,
    captains,
    setBets,
    bets,
    setFoundGolfer,
    foundGolfer,
    setGroups,
    groups,
    setAllPlayersInTable,
    allPlayersInTable,
    setCourseData,
    courseData,
  ]);
}
