
import React from 'react';
import { Subject } from './types';

export const SCHOOL_NAME = "THE ROYAL CAMBRIDGE";

export const PTB_SYLLABUS: Record<Subject, string[]> = {
  [Subject.MATHEMATICS]: ["Quadratic Equations", "Theory of Quadratic Equations", "Variations", "Partial Fractions", "Sets and Functions", "Basic Statistics", "Linear Equations and Inequalities"],
  [Subject.PHYSICS]: ["Simple Harmonic Motion", "Sound", "Geometrical Optics", "Electrostatics", "Current Electricity", "Electromagnetism", "Introductory Electronics"],
  [Subject.CHEMISTRY]: ["Chemical Equilibrium", "Acids, Bases and Salts", "Organic Chemistry", "Hydrocarbons", "Biochemistry", "Environmental Chemistry I", "Environmental Chemistry II"],
  [Subject.BIOLOGY]: ["Gaseous Exchange", "Homeostasis", "Coordination and Control", "Support and Movement", "Reproduction", "Inheritance", "Man and His Environment"],
  [Subject.COMPUTER_SCIENCE]: ["Problem Solving", "Data Types", "Input/Output Statements", "Control Structures", "Arrays", "Graphics in BASIC", "Microsoft Word"],
  [Subject.ENGLISH]: ["The Prophet (PBUH) - An Embodiment of Justice", "Chinese New Year", "Try Again", "First Aid", "The Rain", "Television vs. Newspapers", "Little by Little One Walks Far"],
  [Subject.URDU]: ["Hamd", "Naat", "Nazriya-e-Pakistan", "Paristan ki Shahzadi", "Mujhe Mere Doston se Bachao", "Malamati", "Choghal Khor"],
  [Subject.ISLAMIYAT]: ["Surah Al-Ahzab", "Surah Al-Mumtahina", "Hadith 1-10", "Aqeeda-e-Risalat", "Zakat", "Hajj", "Jihad"],
  [Subject.PAK_STUDIES]: ["History of Pakistan II", "Foreign Policy of Pakistan", "Economic Development", "Population, Society and Culture of Pakistan"]
};
