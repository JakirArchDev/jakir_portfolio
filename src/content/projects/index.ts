import type { Project } from './types';
import { aiRevitAutomationPlatform } from './ai-revit-automation-platform';
import { aiRevitWallPanelization } from './ai-revit-wall-panelization';
import { assemblyProcedureWorkbench } from './assembly-procedure-workbench';
import { autocadEngineeringAutomation } from './autocad-engineering-automation';
import { bim360VirtualTour } from './bim-360-virtual-tour';
import { bimAnalysis4dPlanning } from './bim-analysis-4d-planning';
import { bimAssetManagementDigitalTwin } from './bim-asset-management-digital-twin';
import { browserConstructionTakeoff } from './browser-construction-takeoff';
import { cabinetConfiguratorSketchup } from './cabinet-configurator-sketchup';
import { cadMeasurementCloud } from './cad-measurement-cloud';
import { drawingStepWorkInstructions } from './drawing-step-work-instructions';
import { fabricationCadCncWorkbench } from './fabrication-cad-cnc-workbench';
import { floorHeatingLayoutGenerator } from './floor-heating-layout-generator';
import { geospatialBimIntegration } from './geospatial-bim-integration';
import { ifcDamageExport } from './ifc-damage-export';
import { industrialSiteFieldVerification } from './industrial-site-field-verification';
import { openbimCoordinationValidation } from './openbim-coordination-validation';
import { parametricModularCad } from './parametric-modular-cad';
import { permitDrawingWorkbench } from './permit-drawing-workbench';
import { precastDuctBankConfigurator } from './precast-duct-bank-configurator';
import { revitCadSleevePlacement } from './revit-cad-sleeve-placement';
import { revitClashCoordination } from './revit-clash-coordination';
import { revitMepPenetration } from './revit-mep-penetration';
import { revitPanelJointController } from './revit-panel-joint-controller';
import { revitTaggingAutomation } from './revit-tagging-automation';
import { sketchupFittedFurnitureConfigurator } from './sketchup-fitted-furniture-configurator';
import { teklaAiModelAssistant } from './tekla-ai-model-assistant';
import { teklaAutoDimension } from './tekla-auto-dimension';
import { teklaDrawingDimensionValidation } from './tekla-drawing-dimension-validation';
import { teklaGaDrawingAutomation } from './tekla-ga-drawing-automation';
import { tradePreconstructionEstimating } from './trade-preconstruction-estimating';

export type { Metric, Project, ProjectImage } from './types';
export { capabilities, type Capability, type ProjectStatus } from './capabilities';

/**
 * Case studies in three tiers, in display order. The order drives the home page, the numbers
 * shown on cards, the previous/next links on project pages, and the portfolio PDF.
 */
export const tiers = [
  {
    id: 'featured',
    title: 'Featured case studies',
    intro:
      'Drawing generation, computational geometry, fabrication output and engineering validation — the work most relevant to CAD and engineering automation.',
    projects: [
      permitDrawingWorkbench,
      floorHeatingLayoutGenerator,
      precastDuctBankConfigurator,
      fabricationCadCncWorkbench,
      browserConstructionTakeoff,
      assemblyProcedureWorkbench,
      autocadEngineeringAutomation,
      geospatialBimIntegration,
      teklaDrawingDimensionValidation,
      aiRevitAutomationPlatform,
    ],
  },
  {
    id: 'advanced',
    title: 'Advanced engineering software and automation',
    intro: 'Geometric algorithms, automated drawing production and validation across CAD, Tekla, Revit and the web.',
    projects: [
      cadMeasurementCloud,
      teklaAutoDimension,
      industrialSiteFieldVerification,
      parametricModularCad,
      teklaGaDrawingAutomation,
      revitCadSleevePlacement,
      openbimCoordinationValidation,
      drawingStepWorkInstructions,
      tradePreconstructionEstimating,
      revitTaggingAutomation,
      revitClashCoordination,
      revitMepPenetration,
      teklaAiModelAssistant,
    ],
  },
  {
    id: 'additional',
    title: 'Additional AEC automation capabilities',
    intro: 'BIM, fabrication, digital twins and configurators.',
    projects: [
      aiRevitWallPanelization,
      revitPanelJointController,
      ifcDamageExport,
      bimAnalysis4dPlanning,
      bimAssetManagementDigitalTwin,
      bim360VirtualTour,
      sketchupFittedFurnitureConfigurator,
      cabinetConfiguratorSketchup,
    ],
  },
] as const satisfies readonly { id: string; title: string; intro: string; projects: readonly Project[] }[];

export type TierId = (typeof tiers)[number]['id'];

/** All case studies in display order. */
export const projects: Project[] = tiers.flatMap((tier) => tier.projects);

/** The featured (first-tier) case studies. */
export const featuredProjects: Project[] = [...tiers[0].projects];

/** Which tier a case study belongs to. */
export const tierOf = (id: string): TierId => tiers.find((t) => t.projects.some((p) => p.id === id))?.id ?? 'additional';
