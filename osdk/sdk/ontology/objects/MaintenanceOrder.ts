import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShiftSchedule } from './ShiftSchedule.js';
import type { ProductionLog } from './ProductionLog.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MaintenanceOrder {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'equipmentId'
    | 'estimatedDurationHours'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompleted'
    | 'orderId'
    | 'priority'
    | 'scheduledDate'
    | 'scheduleId'
    | 'technicianNotes'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly relatedProductionLogs: ProductionLog.ObjectSet;
    readonly sourceShift: $SingleLinkAccessor<ShiftSchedule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EquipmentId'
     */
    readonly equipmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationHours'
     */
    readonly estimatedDurationHours: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCompleted'
     */
    readonly isCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderId'
     */
    readonly orderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Priority'
     */
    readonly priority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDate'
     */
    readonly scheduledDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleId'
     */
    readonly scheduleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TechnicianNotes'
     */
    readonly technicianNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MaintenanceOrder, MaintenanceOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaintenanceOrder.Props = keyof MaintenanceOrder.Props,
  > = $Osdk.Instance<MaintenanceOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaintenanceOrder.Props = keyof MaintenanceOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaintenanceOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaintenanceOrder';
  primaryKeyApiName: 'orderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaintenanceOrder.ObjectSet;
    props: MaintenanceOrder.Props;
    linksType: MaintenanceOrder.Links;
    strictProps: MaintenanceOrder.StrictProps;
    requiredProps: 'orderId';
    apiName: 'MaintenanceOrder';
    description: 'A coordination record for equipment maintenance scheduling — administrative tracking only, not an operational maintenance directive.';
    displayName: 'Maintenance Order';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      relatedProductionLogs: $ObjectMetadata.Link<ProductionLog, true>;
      sourceShift: $ObjectMetadata.Link<ShiftSchedule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'orderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EquipmentId'
       */
      equipmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationHours'
       */
      estimatedDurationHours: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCompleted'
       */
      isCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderId'
       */
      orderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Priority'
       */
      priority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDate'
       */
      scheduledDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleId'
       */
      scheduleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TechnicianNotes'
       */
      technicianNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MaintenanceOrder';
    status: 'ACTIVE';
    titleProperty: 'orderId';
    type: 'object';
    visibility: undefined;
  };
}

export const MaintenanceOrder = {
  type: 'object',
  apiName: 'MaintenanceOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'orderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaintenanceOrder',
  },
} satisfies MaintenanceOrder & { internalDoNotUseMetadata: { rid: string } } as MaintenanceOrder;
