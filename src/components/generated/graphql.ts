/* eslint-disable */
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type AssetConnectInput = {
  /** Allow to specify document position in list of connected documents, will default to appending at end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Document to connect */
  where: AssetWhereUniqueInput;
};

export type AssetCreateInput = {
  createdAt?: unknown;
  fileName?: string | null | undefined;
  iconLifegoal?: LifegoalCreateManyInlineInput | null | undefined;
  iconProject?: ProjectCreateManyInlineInput | null | undefined;
  iconTask?: TaskCreateManyInlineInput | null | undefined;
  imageCategory?: CategoryCreateManyInlineInput | null | undefined;
  /** Inline mutations for managing document localizations excluding the default locale */
  localizations?: AssetCreateLocalizationsInput | null | undefined;
  updatedAt?: unknown;
  /** Optionally the system can upload a file for you, for that you need to provide a publicly accessible url */
  uploadUrl?: string | null | undefined;
};

export type AssetCreateLocalizationDataInput = {
  createdAt?: unknown;
  fileName?: string | null | undefined;
  updatedAt?: unknown;
  /** Optionally the system can upload a file for you, for that you need to provide a publicly accessible url */
  uploadUrl?: string | null | undefined;
};

export type AssetCreateLocalizationInput = {
  /** Localization input */
  data: AssetCreateLocalizationDataInput;
  locale: Locale;
};

export type AssetCreateLocalizationsInput = {
  /** Create localizations for the newly-created document */
  create?: Array<AssetCreateLocalizationInput> | null | undefined;
};

export type AssetCreateManyInlineInput = {
  /** Connect multiple existing Asset documents */
  connect?: Array<AssetWhereUniqueInput> | null | undefined;
  /** Create and connect multiple existing Asset documents */
  create?: Array<AssetCreateInput> | null | undefined;
};

export type AssetCreateOneInlineInput = {
  /** Connect one existing Asset document */
  connect?: AssetWhereUniqueInput | null | undefined;
  /** Create and connect one Asset document */
  create?: AssetCreateInput | null | undefined;
};

export type AssetUpdateInput = {
  fileName?: string | null | undefined;
  iconLifegoal?: LifegoalUpdateManyInlineInput | null | undefined;
  iconProject?: ProjectUpdateManyInlineInput | null | undefined;
  iconTask?: TaskUpdateManyInlineInput | null | undefined;
  imageCategory?: CategoryUpdateManyInlineInput | null | undefined;
  /** Manage document localizations */
  localizations?: AssetUpdateLocalizationsInput | null | undefined;
  /** Use this to define if its a reupload for the asset */
  reUpload?: boolean | null | undefined;
  /** Optionally the system can upload a file for you, for that you need to provide a publicly accessible url */
  uploadUrl?: string | null | undefined;
};

export type AssetUpdateLocalizationDataInput = {
  fileName?: string | null | undefined;
  /** Use this to define if its a reupload for the asset */
  reUpload?: boolean | null | undefined;
  /** Optionally the system can upload a file for you, for that you need to provide a publicly accessible url */
  uploadUrl?: string | null | undefined;
};

export type AssetUpdateLocalizationInput = {
  data: AssetUpdateLocalizationDataInput;
  locale: Locale;
};

export type AssetUpdateLocalizationsInput = {
  /** Localizations to create */
  create?: Array<AssetCreateLocalizationInput> | null | undefined;
  /** Localizations to delete */
  delete?: Array<Locale> | null | undefined;
  /** Localizations to update */
  update?: Array<AssetUpdateLocalizationInput> | null | undefined;
  upsert?: Array<AssetUpsertLocalizationInput> | null | undefined;
};

export type AssetUpdateManyInlineInput = {
  /** Connect multiple existing Asset documents */
  connect?: Array<AssetConnectInput> | null | undefined;
  /** Create and connect multiple Asset documents */
  create?: Array<AssetCreateInput> | null | undefined;
  /** Delete multiple Asset documents */
  delete?: Array<AssetWhereUniqueInput> | null | undefined;
  /** Disconnect multiple Asset documents */
  disconnect?: Array<AssetWhereUniqueInput> | null | undefined;
  /** Override currently-connected documents with multiple existing Asset documents */
  set?: Array<AssetWhereUniqueInput> | null | undefined;
  /** Update multiple Asset documents */
  update?: Array<AssetUpdateWithNestedWhereUniqueInput> | null | undefined;
  /** Upsert multiple Asset documents */
  upsert?: Array<AssetUpsertWithNestedWhereUniqueInput> | null | undefined;
};

export type AssetUpdateOneInlineInput = {
  /** Connect existing Asset document */
  connect?: AssetWhereUniqueInput | null | undefined;
  /** Create and connect one Asset document */
  create?: AssetCreateInput | null | undefined;
  /** Delete currently connected Asset document */
  delete?: boolean | null | undefined;
  /** Disconnect currently connected Asset document */
  disconnect?: boolean | null | undefined;
  /** Update single Asset document */
  update?: AssetUpdateWithNestedWhereUniqueInput | null | undefined;
  /** Upsert single Asset document */
  upsert?: AssetUpsertWithNestedWhereUniqueInput | null | undefined;
};

export type AssetUpdateWithNestedWhereUniqueInput = {
  /** Document to update */
  data: AssetUpdateInput;
  /** Unique document search */
  where: AssetWhereUniqueInput;
};

export type AssetUpsertInput = {
  /** Create document if it didn't exist */
  create: AssetCreateInput;
  /** Update document if it exists */
  update: AssetUpdateInput;
};

export type AssetUpsertLocalizationInput = {
  create: AssetCreateLocalizationDataInput;
  locale: Locale;
  update: AssetUpdateLocalizationDataInput;
};

export type AssetUpsertWithNestedWhereUniqueInput = {
  /** Upsert data */
  data: AssetUpsertInput;
  /** Unique document search */
  where: AssetWhereUniqueInput;
};

/** References Asset record uniquely */
export type AssetWhereUniqueInput = {
  id?: string | number | null | undefined;
};

export type BasicTodoCreateInput = {
  todo?: TodoCreateOneInlineInput | null | undefined;
  updatedAt?: unknown;
};

export type BasicTodoCreateManyInlineInput = {
  /** Create and connect multiple existing BasicTodo documents */
  create?: Array<BasicTodoCreateInput> | null | undefined;
};

export type BasicTodoCreateWithPositionInput = {
  /** Document to create */
  data: BasicTodoCreateInput;
  /** Position in the list of existing component instances, will default to appending at the end of list */
  position?: ConnectPositionInput | null | undefined;
};

export type BasicTodoUpdateInput = {
  todo?: TodoUpdateOneInlineInput | null | undefined;
};

export type BasicTodoUpdateManyInlineInput = {
  /** Create and connect multiple BasicTodo component instances */
  create?: Array<BasicTodoCreateWithPositionInput> | null | undefined;
  /** Delete multiple BasicTodo documents */
  delete?: Array<BasicTodoWhereUniqueInput> | null | undefined;
  /** Update multiple BasicTodo component instances */
  update?: Array<BasicTodoUpdateWithNestedWhereUniqueAndPositionInput> | null | undefined;
  /** Upsert multiple BasicTodo component instances */
  upsert?: Array<BasicTodoUpsertWithNestedWhereUniqueAndPositionInput> | null | undefined;
};

export type BasicTodoUpdateWithNestedWhereUniqueAndPositionInput = {
  /** Document to update */
  data?: BasicTodoUpdateInput | null | undefined;
  /** Position in the list of existing component instances, will default to appending at the end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Unique component instance search */
  where: BasicTodoWhereUniqueInput;
};

export type BasicTodoUpsertInput = {
  /** Create document if it didn't exist */
  create: BasicTodoCreateInput;
  /** Update document if it exists */
  update: BasicTodoUpdateInput;
};

export type BasicTodoUpsertWithNestedWhereUniqueAndPositionInput = {
  /** Document to upsert */
  data?: BasicTodoUpsertInput | null | undefined;
  /** Position in the list of existing component instances, will default to appending at the end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Unique component instance search */
  where: BasicTodoWhereUniqueInput;
};

/** References BasicTodo record uniquely */
export type BasicTodoWhereUniqueInput = {
  id?: string | number | null | undefined;
};

export type BonusEnum =
  | 'dailyHighlight'
  | 'dailyTop'
  | 'regular'
  | 'weeklyTop'
  | '%future added value';

export type CategoryConnectInput = {
  /** Allow to specify document position in list of connected documents, will default to appending at end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Document to connect */
  where: CategoryWhereUniqueInput;
};

export type CategoryCreateInput = {
  colour?: string | null | undefined;
  createdAt?: unknown;
  description?: string | null | undefined;
  image?: AssetCreateOneInlineInput | null | undefined;
  name: string;
  position?: number | null | undefined;
  projects?: ProjectCreateManyInlineInput | null | undefined;
  todos?: TodoCreateManyInlineInput | null | undefined;
  updatedAt?: unknown;
};

export type CategoryCreateManyInlineInput = {
  /** Connect multiple existing Category documents */
  connect?: Array<CategoryWhereUniqueInput> | null | undefined;
  /** Create and connect multiple existing Category documents */
  create?: Array<CategoryCreateInput> | null | undefined;
};

export type CategoryCreateOneInlineInput = {
  /** Connect one existing Category document */
  connect?: CategoryWhereUniqueInput | null | undefined;
  /** Create and connect one Category document */
  create?: CategoryCreateInput | null | undefined;
};

export type CategoryUpdateInput = {
  colour?: string | null | undefined;
  description?: string | null | undefined;
  image?: AssetUpdateOneInlineInput | null | undefined;
  name?: string | null | undefined;
  position?: number | null | undefined;
  projects?: ProjectUpdateManyInlineInput | null | undefined;
  todos?: TodoUpdateManyInlineInput | null | undefined;
};

export type CategoryUpdateManyInlineInput = {
  /** Connect multiple existing Category documents */
  connect?: Array<CategoryConnectInput> | null | undefined;
  /** Create and connect multiple Category documents */
  create?: Array<CategoryCreateInput> | null | undefined;
  /** Delete multiple Category documents */
  delete?: Array<CategoryWhereUniqueInput> | null | undefined;
  /** Disconnect multiple Category documents */
  disconnect?: Array<CategoryWhereUniqueInput> | null | undefined;
  /** Override currently-connected documents with multiple existing Category documents */
  set?: Array<CategoryWhereUniqueInput> | null | undefined;
  /** Update multiple Category documents */
  update?: Array<CategoryUpdateWithNestedWhereUniqueInput> | null | undefined;
  /** Upsert multiple Category documents */
  upsert?: Array<CategoryUpsertWithNestedWhereUniqueInput> | null | undefined;
};

export type CategoryUpdateOneInlineInput = {
  /** Connect existing Category document */
  connect?: CategoryWhereUniqueInput | null | undefined;
  /** Create and connect one Category document */
  create?: CategoryCreateInput | null | undefined;
  /** Delete currently connected Category document */
  delete?: boolean | null | undefined;
  /** Disconnect currently connected Category document */
  disconnect?: boolean | null | undefined;
  /** Update single Category document */
  update?: CategoryUpdateWithNestedWhereUniqueInput | null | undefined;
  /** Upsert single Category document */
  upsert?: CategoryUpsertWithNestedWhereUniqueInput | null | undefined;
};

export type CategoryUpdateWithNestedWhereUniqueInput = {
  /** Document to update */
  data: CategoryUpdateInput;
  /** Unique document search */
  where: CategoryWhereUniqueInput;
};

export type CategoryUpsertInput = {
  /** Create document if it didn't exist */
  create: CategoryCreateInput;
  /** Update document if it exists */
  update: CategoryUpdateInput;
};

export type CategoryUpsertWithNestedWhereUniqueInput = {
  /** Upsert data */
  data: CategoryUpsertInput;
  /** Unique document search */
  where: CategoryWhereUniqueInput;
};

/** References Category record uniquely */
export type CategoryWhereUniqueInput = {
  id?: string | number | null | undefined;
  name?: string | null | undefined;
  position?: number | null | undefined;
};

export type ColoursEnum =
  | 'black'
  | 'blue'
  | 'green'
  | 'navy'
  | 'orange'
  | 'red'
  | 'violet'
  | 'white'
  | 'yellow'
  | '%future added value';

export type ConnectPositionInput = {
  /** Connect document after specified document */
  after?: string | number | null | undefined;
  /** Connect document before specified document */
  before?: string | number | null | undefined;
  /** Connect document at last position */
  end?: boolean | null | undefined;
  /** Connect document at first position */
  start?: boolean | null | undefined;
};

export type CurrentTodoCreateInput = {
  todo?: TodoCreateOneInlineInput | null | undefined;
  updatedAt?: unknown;
};

export type CurrentTodoCreateManyInlineInput = {
  /** Create and connect multiple existing CurrentTodo documents */
  create?: Array<CurrentTodoCreateInput> | null | undefined;
};

export type CurrentTodoCreateWithPositionInput = {
  /** Document to create */
  data: CurrentTodoCreateInput;
  /** Position in the list of existing component instances, will default to appending at the end of list */
  position?: ConnectPositionInput | null | undefined;
};

export type CurrentTodoUpdateInput = {
  todo?: TodoUpdateOneInlineInput | null | undefined;
};

export type CurrentTodoUpdateManyInlineInput = {
  /** Create and connect multiple CurrentTodo component instances */
  create?: Array<CurrentTodoCreateWithPositionInput> | null | undefined;
  /** Delete multiple CurrentTodo documents */
  delete?: Array<CurrentTodoWhereUniqueInput> | null | undefined;
  /** Update multiple CurrentTodo component instances */
  update?: Array<CurrentTodoUpdateWithNestedWhereUniqueAndPositionInput> | null | undefined;
  /** Upsert multiple CurrentTodo component instances */
  upsert?: Array<CurrentTodoUpsertWithNestedWhereUniqueAndPositionInput> | null | undefined;
};

export type CurrentTodoUpdateWithNestedWhereUniqueAndPositionInput = {
  /** Document to update */
  data?: CurrentTodoUpdateInput | null | undefined;
  /** Position in the list of existing component instances, will default to appending at the end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Unique component instance search */
  where: CurrentTodoWhereUniqueInput;
};

export type CurrentTodoUpsertInput = {
  /** Create document if it didn't exist */
  create: CurrentTodoCreateInput;
  /** Update document if it exists */
  update: CurrentTodoUpdateInput;
};

export type CurrentTodoUpsertWithNestedWhereUniqueAndPositionInput = {
  /** Document to upsert */
  data?: CurrentTodoUpsertInput | null | undefined;
  /** Position in the list of existing component instances, will default to appending at the end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Unique component instance search */
  where: CurrentTodoWhereUniqueInput;
};

/** References CurrentTodo record uniquely */
export type CurrentTodoWhereUniqueInput = {
  id?: string | number | null | undefined;
};

export type GoogleUserConnectInput = {
  /** Allow to specify document position in list of connected documents, will default to appending at end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Document to connect */
  where: GoogleUserWhereUniqueInput;
};

export type GoogleUserCreateInput = {
  createdAt?: unknown;
  email: string;
  familyName?: string | null | undefined;
  givenName?: string | null | undefined;
  lifegoal?: LifegoalCreateManyInlineInput | null | undefined;
  name: string;
  picture?: string | null | undefined;
  pointsAward?: RewardCreateManyInlineInput | null | undefined;
  pointsTotal?: number | null | undefined;
  project?: ProjectCreateManyInlineInput | null | undefined;
  task?: TaskCreateManyInlineInput | null | undefined;
  updatedAt?: unknown;
  verifiedEmail?: boolean | null | undefined;
};

export type GoogleUserCreateManyInlineInput = {
  /** Connect multiple existing GoogleUser documents */
  connect?: Array<GoogleUserWhereUniqueInput> | null | undefined;
  /** Create and connect multiple existing GoogleUser documents */
  create?: Array<GoogleUserCreateInput> | null | undefined;
};

export type GoogleUserCreateOneInlineInput = {
  /** Connect one existing GoogleUser document */
  connect?: GoogleUserWhereUniqueInput | null | undefined;
  /** Create and connect one GoogleUser document */
  create?: GoogleUserCreateInput | null | undefined;
};

export type GoogleUserUpdateInput = {
  email?: string | null | undefined;
  familyName?: string | null | undefined;
  givenName?: string | null | undefined;
  lifegoal?: LifegoalUpdateManyInlineInput | null | undefined;
  name?: string | null | undefined;
  picture?: string | null | undefined;
  pointsAward?: RewardUpdateManyInlineInput | null | undefined;
  pointsTotal?: number | null | undefined;
  project?: ProjectUpdateManyInlineInput | null | undefined;
  task?: TaskUpdateManyInlineInput | null | undefined;
  verifiedEmail?: boolean | null | undefined;
};

export type GoogleUserUpdateManyInlineInput = {
  /** Connect multiple existing GoogleUser documents */
  connect?: Array<GoogleUserConnectInput> | null | undefined;
  /** Create and connect multiple GoogleUser documents */
  create?: Array<GoogleUserCreateInput> | null | undefined;
  /** Delete multiple GoogleUser documents */
  delete?: Array<GoogleUserWhereUniqueInput> | null | undefined;
  /** Disconnect multiple GoogleUser documents */
  disconnect?: Array<GoogleUserWhereUniqueInput> | null | undefined;
  /** Override currently-connected documents with multiple existing GoogleUser documents */
  set?: Array<GoogleUserWhereUniqueInput> | null | undefined;
  /** Update multiple GoogleUser documents */
  update?: Array<GoogleUserUpdateWithNestedWhereUniqueInput> | null | undefined;
  /** Upsert multiple GoogleUser documents */
  upsert?: Array<GoogleUserUpsertWithNestedWhereUniqueInput> | null | undefined;
};

export type GoogleUserUpdateOneInlineInput = {
  /** Connect existing GoogleUser document */
  connect?: GoogleUserWhereUniqueInput | null | undefined;
  /** Create and connect one GoogleUser document */
  create?: GoogleUserCreateInput | null | undefined;
  /** Delete currently connected GoogleUser document */
  delete?: boolean | null | undefined;
  /** Disconnect currently connected GoogleUser document */
  disconnect?: boolean | null | undefined;
  /** Update single GoogleUser document */
  update?: GoogleUserUpdateWithNestedWhereUniqueInput | null | undefined;
  /** Upsert single GoogleUser document */
  upsert?: GoogleUserUpsertWithNestedWhereUniqueInput | null | undefined;
};

export type GoogleUserUpdateWithNestedWhereUniqueInput = {
  /** Document to update */
  data: GoogleUserUpdateInput;
  /** Unique document search */
  where: GoogleUserWhereUniqueInput;
};

export type GoogleUserUpsertInput = {
  /** Create document if it didn't exist */
  create: GoogleUserCreateInput;
  /** Update document if it exists */
  update: GoogleUserUpdateInput;
};

export type GoogleUserUpsertWithNestedWhereUniqueInput = {
  /** Upsert data */
  data: GoogleUserUpsertInput;
  /** Unique document search */
  where: GoogleUserWhereUniqueInput;
};

/** References GoogleUser record uniquely */
export type GoogleUserWhereUniqueInput = {
  email?: string | null | undefined;
  id?: string | number | null | undefined;
};

export type LifegoalConnectInput = {
  /** Allow to specify document position in list of connected documents, will default to appending at end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Document to connect */
  where: LifegoalWhereUniqueInput;
};

export type LifegoalCreateInput = {
  colour: ColoursEnum;
  createdAt?: unknown;
  description?: string | null | undefined;
  googleUser?: GoogleUserCreateOneInlineInput | null | undefined;
  icon?: AssetCreateManyInlineInput | null | undefined;
  isActive: boolean;
  name: string;
  projects?: ProjectCreateManyInlineInput | null | undefined;
  updatedAt?: unknown;
};

export type LifegoalCreateManyInlineInput = {
  /** Connect multiple existing Lifegoal documents */
  connect?: Array<LifegoalWhereUniqueInput> | null | undefined;
  /** Create and connect multiple existing Lifegoal documents */
  create?: Array<LifegoalCreateInput> | null | undefined;
};

export type LifegoalCreateOneInlineInput = {
  /** Connect one existing Lifegoal document */
  connect?: LifegoalWhereUniqueInput | null | undefined;
  /** Create and connect one Lifegoal document */
  create?: LifegoalCreateInput | null | undefined;
};

export type LifegoalUpdateInput = {
  colour?: ColoursEnum | null | undefined;
  description?: string | null | undefined;
  googleUser?: GoogleUserUpdateOneInlineInput | null | undefined;
  icon?: AssetUpdateManyInlineInput | null | undefined;
  isActive?: boolean | null | undefined;
  name?: string | null | undefined;
  projects?: ProjectUpdateManyInlineInput | null | undefined;
};

export type LifegoalUpdateManyInlineInput = {
  /** Connect multiple existing Lifegoal documents */
  connect?: Array<LifegoalConnectInput> | null | undefined;
  /** Create and connect multiple Lifegoal documents */
  create?: Array<LifegoalCreateInput> | null | undefined;
  /** Delete multiple Lifegoal documents */
  delete?: Array<LifegoalWhereUniqueInput> | null | undefined;
  /** Disconnect multiple Lifegoal documents */
  disconnect?: Array<LifegoalWhereUniqueInput> | null | undefined;
  /** Override currently-connected documents with multiple existing Lifegoal documents */
  set?: Array<LifegoalWhereUniqueInput> | null | undefined;
  /** Update multiple Lifegoal documents */
  update?: Array<LifegoalUpdateWithNestedWhereUniqueInput> | null | undefined;
  /** Upsert multiple Lifegoal documents */
  upsert?: Array<LifegoalUpsertWithNestedWhereUniqueInput> | null | undefined;
};

export type LifegoalUpdateOneInlineInput = {
  /** Connect existing Lifegoal document */
  connect?: LifegoalWhereUniqueInput | null | undefined;
  /** Create and connect one Lifegoal document */
  create?: LifegoalCreateInput | null | undefined;
  /** Delete currently connected Lifegoal document */
  delete?: boolean | null | undefined;
  /** Disconnect currently connected Lifegoal document */
  disconnect?: boolean | null | undefined;
  /** Update single Lifegoal document */
  update?: LifegoalUpdateWithNestedWhereUniqueInput | null | undefined;
  /** Upsert single Lifegoal document */
  upsert?: LifegoalUpsertWithNestedWhereUniqueInput | null | undefined;
};

export type LifegoalUpdateWithNestedWhereUniqueInput = {
  /** Document to update */
  data: LifegoalUpdateInput;
  /** Unique document search */
  where: LifegoalWhereUniqueInput;
};

export type LifegoalUpsertInput = {
  /** Create document if it didn't exist */
  create: LifegoalCreateInput;
  /** Update document if it exists */
  update: LifegoalUpdateInput;
};

export type LifegoalUpsertWithNestedWhereUniqueInput = {
  /** Upsert data */
  data: LifegoalUpsertInput;
  /** Unique document search */
  where: LifegoalWhereUniqueInput;
};

/** References Lifegoal record uniquely */
export type LifegoalWhereUniqueInput = {
  id?: string | number | null | undefined;
  name?: string | null | undefined;
};

/** Locale system enumeration */
export type Locale =
  /** System locale */
  | 'en'
  | '%future added value';

export type MilestoneConnectInput = {
  /** Allow to specify document position in list of connected documents, will default to appending at end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Document to connect */
  where: MilestoneWhereUniqueInput;
};

export type MilestoneCreateInput = {
  clqfp9jrp1ghh01rq1qn8653p?: ProjectCreateManyInlineInput | null | undefined;
  createdAt?: unknown;
  resourceUrl?: string | null | undefined;
  title: string;
  todos?: TodoCreateManyInlineInput | null | undefined;
  type?: MilestoneTypeEnum | null | undefined;
  updatedAt?: unknown;
};

export type MilestoneCreateManyInlineInput = {
  /** Connect multiple existing Milestone documents */
  connect?: Array<MilestoneWhereUniqueInput> | null | undefined;
  /** Create and connect multiple existing Milestone documents */
  create?: Array<MilestoneCreateInput> | null | undefined;
};

export type MilestoneTypeEnum =
  | 'api_tutorials'
  | 'apollo_odyssey'
  | 'hygraph'
  | '%future added value';

export type MilestoneUpdateInput = {
  clqfp9jrp1ghh01rq1qn8653p?: ProjectUpdateManyInlineInput | null | undefined;
  resourceUrl?: string | null | undefined;
  title?: string | null | undefined;
  todos?: TodoUpdateManyInlineInput | null | undefined;
  type?: MilestoneTypeEnum | null | undefined;
};

export type MilestoneUpdateManyInlineInput = {
  /** Connect multiple existing Milestone documents */
  connect?: Array<MilestoneConnectInput> | null | undefined;
  /** Create and connect multiple Milestone documents */
  create?: Array<MilestoneCreateInput> | null | undefined;
  /** Delete multiple Milestone documents */
  delete?: Array<MilestoneWhereUniqueInput> | null | undefined;
  /** Disconnect multiple Milestone documents */
  disconnect?: Array<MilestoneWhereUniqueInput> | null | undefined;
  /** Override currently-connected documents with multiple existing Milestone documents */
  set?: Array<MilestoneWhereUniqueInput> | null | undefined;
  /** Update multiple Milestone documents */
  update?: Array<MilestoneUpdateWithNestedWhereUniqueInput> | null | undefined;
  /** Upsert multiple Milestone documents */
  upsert?: Array<MilestoneUpsertWithNestedWhereUniqueInput> | null | undefined;
};

export type MilestoneUpdateWithNestedWhereUniqueInput = {
  /** Document to update */
  data: MilestoneUpdateInput;
  /** Unique document search */
  where: MilestoneWhereUniqueInput;
};

export type MilestoneUpsertInput = {
  /** Create document if it didn't exist */
  create: MilestoneCreateInput;
  /** Update document if it exists */
  update: MilestoneUpdateInput;
};

export type MilestoneUpsertWithNestedWhereUniqueInput = {
  /** Upsert data */
  data: MilestoneUpsertInput;
  /** Unique document search */
  where: MilestoneWhereUniqueInput;
};

/** References Milestone record uniquely */
export type MilestoneWhereUniqueInput = {
  id?: string | number | null | undefined;
  resourceUrl?: string | null | undefined;
  title?: string | null | undefined;
};

export type PriorityEnum =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | '%future added value';

export type ProjectConnectInput = {
  /** Allow to specify document position in list of connected documents, will default to appending at end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Document to connect */
  where: ProjectWhereUniqueInput;
};

export type ProjectCreateInput = {
  clqfp95es1f1o01tb4zl77620?: CategoryCreateManyInlineInput | null | undefined;
  createdAt?: unknown;
  description?: string | null | undefined;
  googleUser?: GoogleUserCreateOneInlineInput | null | undefined;
  icon?: AssetCreateManyInlineInput | null | undefined;
  lifegoal?: LifegoalCreateOneInlineInput | null | undefined;
  milestones?: MilestoneCreateManyInlineInput | null | undefined;
  rank?: number | null | undefined;
  tasks?: TaskCreateManyInlineInput | null | undefined;
  title: string;
  updatedAt?: unknown;
};

export type ProjectCreateManyInlineInput = {
  /** Connect multiple existing Project documents */
  connect?: Array<ProjectWhereUniqueInput> | null | undefined;
  /** Create and connect multiple existing Project documents */
  create?: Array<ProjectCreateInput> | null | undefined;
};

export type ProjectCreateOneInlineInput = {
  /** Connect one existing Project document */
  connect?: ProjectWhereUniqueInput | null | undefined;
  /** Create and connect one Project document */
  create?: ProjectCreateInput | null | undefined;
};

export type ProjectUpdateInput = {
  clqfp95es1f1o01tb4zl77620?: CategoryUpdateManyInlineInput | null | undefined;
  description?: string | null | undefined;
  googleUser?: GoogleUserUpdateOneInlineInput | null | undefined;
  icon?: AssetUpdateManyInlineInput | null | undefined;
  lifegoal?: LifegoalUpdateOneInlineInput | null | undefined;
  milestones?: MilestoneUpdateManyInlineInput | null | undefined;
  rank?: number | null | undefined;
  tasks?: TaskUpdateManyInlineInput | null | undefined;
  title?: string | null | undefined;
};

export type ProjectUpdateManyInlineInput = {
  /** Connect multiple existing Project documents */
  connect?: Array<ProjectConnectInput> | null | undefined;
  /** Create and connect multiple Project documents */
  create?: Array<ProjectCreateInput> | null | undefined;
  /** Delete multiple Project documents */
  delete?: Array<ProjectWhereUniqueInput> | null | undefined;
  /** Disconnect multiple Project documents */
  disconnect?: Array<ProjectWhereUniqueInput> | null | undefined;
  /** Override currently-connected documents with multiple existing Project documents */
  set?: Array<ProjectWhereUniqueInput> | null | undefined;
  /** Update multiple Project documents */
  update?: Array<ProjectUpdateWithNestedWhereUniqueInput> | null | undefined;
  /** Upsert multiple Project documents */
  upsert?: Array<ProjectUpsertWithNestedWhereUniqueInput> | null | undefined;
};

export type ProjectUpdateOneInlineInput = {
  /** Connect existing Project document */
  connect?: ProjectWhereUniqueInput | null | undefined;
  /** Create and connect one Project document */
  create?: ProjectCreateInput | null | undefined;
  /** Delete currently connected Project document */
  delete?: boolean | null | undefined;
  /** Disconnect currently connected Project document */
  disconnect?: boolean | null | undefined;
  /** Update single Project document */
  update?: ProjectUpdateWithNestedWhereUniqueInput | null | undefined;
  /** Upsert single Project document */
  upsert?: ProjectUpsertWithNestedWhereUniqueInput | null | undefined;
};

export type ProjectUpdateWithNestedWhereUniqueInput = {
  /** Document to update */
  data: ProjectUpdateInput;
  /** Unique document search */
  where: ProjectWhereUniqueInput;
};

export type ProjectUpsertInput = {
  /** Create document if it didn't exist */
  create: ProjectCreateInput;
  /** Update document if it exists */
  update: ProjectUpdateInput;
};

export type ProjectUpsertWithNestedWhereUniqueInput = {
  /** Upsert data */
  data: ProjectUpsertInput;
  /** Unique document search */
  where: ProjectWhereUniqueInput;
};

/** References Project record uniquely */
export type ProjectWhereUniqueInput = {
  id?: string | number | null | undefined;
  title?: string | null | undefined;
};

export type RewardConnectInput = {
  /** Allow to specify document position in list of connected documents, will default to appending at end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Document to connect */
  where: RewardWhereUniqueInput;
};

export type RewardCreateInput = {
  cmd88nqnp0osl07ut5nfbax1w?: GoogleUserCreateManyInlineInput | null | undefined;
  createdAt?: unknown;
  task?: TaskCreateOneInlineInput | null | undefined;
  updatedAt?: unknown;
  value: number;
};

export type RewardCreateManyInlineInput = {
  /** Connect multiple existing Reward documents */
  connect?: Array<RewardWhereUniqueInput> | null | undefined;
  /** Create and connect multiple existing Reward documents */
  create?: Array<RewardCreateInput> | null | undefined;
};

export type RewardCreateOneInlineInput = {
  /** Connect one existing Reward document */
  connect?: RewardWhereUniqueInput | null | undefined;
  /** Create and connect one Reward document */
  create?: RewardCreateInput | null | undefined;
};

export type RewardUpdateInput = {
  cmd88nqnp0osl07ut5nfbax1w?: GoogleUserUpdateManyInlineInput | null | undefined;
  task?: TaskUpdateOneInlineInput | null | undefined;
  value?: number | null | undefined;
};

export type RewardUpdateManyInlineInput = {
  /** Connect multiple existing Reward documents */
  connect?: Array<RewardConnectInput> | null | undefined;
  /** Create and connect multiple Reward documents */
  create?: Array<RewardCreateInput> | null | undefined;
  /** Delete multiple Reward documents */
  delete?: Array<RewardWhereUniqueInput> | null | undefined;
  /** Disconnect multiple Reward documents */
  disconnect?: Array<RewardWhereUniqueInput> | null | undefined;
  /** Override currently-connected documents with multiple existing Reward documents */
  set?: Array<RewardWhereUniqueInput> | null | undefined;
  /** Update multiple Reward documents */
  update?: Array<RewardUpdateWithNestedWhereUniqueInput> | null | undefined;
  /** Upsert multiple Reward documents */
  upsert?: Array<RewardUpsertWithNestedWhereUniqueInput> | null | undefined;
};

export type RewardUpdateOneInlineInput = {
  /** Connect existing Reward document */
  connect?: RewardWhereUniqueInput | null | undefined;
  /** Create and connect one Reward document */
  create?: RewardCreateInput | null | undefined;
  /** Delete currently connected Reward document */
  delete?: boolean | null | undefined;
  /** Disconnect currently connected Reward document */
  disconnect?: boolean | null | undefined;
  /** Update single Reward document */
  update?: RewardUpdateWithNestedWhereUniqueInput | null | undefined;
  /** Upsert single Reward document */
  upsert?: RewardUpsertWithNestedWhereUniqueInput | null | undefined;
};

export type RewardUpdateWithNestedWhereUniqueInput = {
  /** Document to update */
  data: RewardUpdateInput;
  /** Unique document search */
  where: RewardWhereUniqueInput;
};

export type RewardUpsertInput = {
  /** Create document if it didn't exist */
  create: RewardCreateInput;
  /** Update document if it exists */
  update: RewardUpdateInput;
};

export type RewardUpsertWithNestedWhereUniqueInput = {
  /** Upsert data */
  data: RewardUpsertInput;
  /** Unique document search */
  where: RewardWhereUniqueInput;
};

/** References Reward record uniquely */
export type RewardWhereUniqueInput = {
  id?: string | number | null | undefined;
};

export type TaskConnectInput = {
  /** Allow to specify document position in list of connected documents, will default to appending at end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Document to connect */
  where: TaskWhereUniqueInput;
};

export type TaskCreateInput = {
  bonuses?: Array<BonusEnum> | null | undefined;
  cmozzlihr08yc07uh0kwfgw6t?: WeekCreateManyInlineInput | null | undefined;
  completedOn?: unknown;
  createdAt?: unknown;
  daylistRank?: number | null | undefined;
  deadline?: unknown;
  googleUser?: GoogleUserCreateOneInlineInput | null | undefined;
  icon?: AssetCreateManyInlineInput | null | undefined;
  isCompleted: boolean;
  name?: string | null | undefined;
  notes?: unknown;
  points?: number | null | undefined;
  pointsAward?: RewardCreateOneInlineInput | null | undefined;
  priority?: PriorityEnum | null | undefined;
  project?: ProjectCreateOneInlineInput | null | undefined;
  projectRank?: number | null | undefined;
  shortNotes?: string | null | undefined;
  updatedAt?: unknown;
};

export type TaskCreateManyInlineInput = {
  /** Connect multiple existing Task documents */
  connect?: Array<TaskWhereUniqueInput> | null | undefined;
  /** Create and connect multiple existing Task documents */
  create?: Array<TaskCreateInput> | null | undefined;
};

export type TaskCreateOneInlineInput = {
  /** Connect one existing Task document */
  connect?: TaskWhereUniqueInput | null | undefined;
  /** Create and connect one Task document */
  create?: TaskCreateInput | null | undefined;
};

export type TaskUpdateInput = {
  bonuses?: Array<BonusEnum> | null | undefined;
  cmozzlihr08yc07uh0kwfgw6t?: WeekUpdateManyInlineInput | null | undefined;
  completedOn?: unknown;
  daylistRank?: number | null | undefined;
  deadline?: unknown;
  googleUser?: GoogleUserUpdateOneInlineInput | null | undefined;
  icon?: AssetUpdateManyInlineInput | null | undefined;
  isCompleted?: boolean | null | undefined;
  name?: string | null | undefined;
  notes?: unknown;
  points?: number | null | undefined;
  pointsAward?: RewardUpdateOneInlineInput | null | undefined;
  priority?: PriorityEnum | null | undefined;
  project?: ProjectUpdateOneInlineInput | null | undefined;
  projectRank?: number | null | undefined;
  shortNotes?: string | null | undefined;
};

export type TaskUpdateManyInlineInput = {
  /** Connect multiple existing Task documents */
  connect?: Array<TaskConnectInput> | null | undefined;
  /** Create and connect multiple Task documents */
  create?: Array<TaskCreateInput> | null | undefined;
  /** Delete multiple Task documents */
  delete?: Array<TaskWhereUniqueInput> | null | undefined;
  /** Disconnect multiple Task documents */
  disconnect?: Array<TaskWhereUniqueInput> | null | undefined;
  /** Override currently-connected documents with multiple existing Task documents */
  set?: Array<TaskWhereUniqueInput> | null | undefined;
  /** Update multiple Task documents */
  update?: Array<TaskUpdateWithNestedWhereUniqueInput> | null | undefined;
  /** Upsert multiple Task documents */
  upsert?: Array<TaskUpsertWithNestedWhereUniqueInput> | null | undefined;
};

export type TaskUpdateOneInlineInput = {
  /** Connect existing Task document */
  connect?: TaskWhereUniqueInput | null | undefined;
  /** Create and connect one Task document */
  create?: TaskCreateInput | null | undefined;
  /** Delete currently connected Task document */
  delete?: boolean | null | undefined;
  /** Disconnect currently connected Task document */
  disconnect?: boolean | null | undefined;
  /** Update single Task document */
  update?: TaskUpdateWithNestedWhereUniqueInput | null | undefined;
  /** Upsert single Task document */
  upsert?: TaskUpsertWithNestedWhereUniqueInput | null | undefined;
};

export type TaskUpdateWithNestedWhereUniqueInput = {
  /** Document to update */
  data: TaskUpdateInput;
  /** Unique document search */
  where: TaskWhereUniqueInput;
};

export type TaskUpsertInput = {
  /** Create document if it didn't exist */
  create: TaskCreateInput;
  /** Update document if it exists */
  update: TaskUpdateInput;
};

export type TaskUpsertWithNestedWhereUniqueInput = {
  /** Upsert data */
  data: TaskUpsertInput;
  /** Unique document search */
  where: TaskWhereUniqueInput;
};

/** References Task record uniquely */
export type TaskWhereUniqueInput = {
  id?: string | number | null | undefined;
  name?: string | null | undefined;
};

export type TodoConnectInput = {
  /** Allow to specify document position in list of connected documents, will default to appending at end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Document to connect */
  where: TodoWhereUniqueInput;
};

export type TodoCreateInput = {
  category?: CategoryCreateOneInlineInput | null | undefined;
  clnxzkh3t5i7701ufcnajalnq?: CurrentTodoCreateManyInlineInput | null | undefined;
  clof3r1dq1ga101ukdj5vgx57?: BasicTodoCreateManyInlineInput | null | undefined;
  clqfp7ozv1fvc01tfdudg7xzo?: MilestoneCreateManyInlineInput | null | undefined;
  completed: boolean;
  createdAt?: unknown;
  current?: boolean | null | undefined;
  dateCompleted?: unknown;
  deadline?: unknown;
  minutesPlanned?: number | null | undefined;
  minutesSpent?: number | null | undefined;
  notes?: string | null | undefined;
  position?: number | null | undefined;
  title: string;
  updatedAt?: unknown;
};

export type TodoCreateManyInlineInput = {
  /** Connect multiple existing Todo documents */
  connect?: Array<TodoWhereUniqueInput> | null | undefined;
  /** Create and connect multiple existing Todo documents */
  create?: Array<TodoCreateInput> | null | undefined;
};

export type TodoCreateOneInlineInput = {
  /** Connect one existing Todo document */
  connect?: TodoWhereUniqueInput | null | undefined;
  /** Create and connect one Todo document */
  create?: TodoCreateInput | null | undefined;
};

export type TodoUpdateInput = {
  category?: CategoryUpdateOneInlineInput | null | undefined;
  clnxzkh3t5i7701ufcnajalnq?: CurrentTodoUpdateManyInlineInput | null | undefined;
  clof3r1dq1ga101ukdj5vgx57?: BasicTodoUpdateManyInlineInput | null | undefined;
  clqfp7ozv1fvc01tfdudg7xzo?: MilestoneUpdateManyInlineInput | null | undefined;
  completed?: boolean | null | undefined;
  current?: boolean | null | undefined;
  dateCompleted?: unknown;
  deadline?: unknown;
  minutesPlanned?: number | null | undefined;
  minutesSpent?: number | null | undefined;
  notes?: string | null | undefined;
  position?: number | null | undefined;
  title?: string | null | undefined;
};

export type TodoUpdateManyInlineInput = {
  /** Connect multiple existing Todo documents */
  connect?: Array<TodoConnectInput> | null | undefined;
  /** Create and connect multiple Todo documents */
  create?: Array<TodoCreateInput> | null | undefined;
  /** Delete multiple Todo documents */
  delete?: Array<TodoWhereUniqueInput> | null | undefined;
  /** Disconnect multiple Todo documents */
  disconnect?: Array<TodoWhereUniqueInput> | null | undefined;
  /** Override currently-connected documents with multiple existing Todo documents */
  set?: Array<TodoWhereUniqueInput> | null | undefined;
  /** Update multiple Todo documents */
  update?: Array<TodoUpdateWithNestedWhereUniqueInput> | null | undefined;
  /** Upsert multiple Todo documents */
  upsert?: Array<TodoUpsertWithNestedWhereUniqueInput> | null | undefined;
};

export type TodoUpdateOneInlineInput = {
  /** Connect existing Todo document */
  connect?: TodoWhereUniqueInput | null | undefined;
  /** Create and connect one Todo document */
  create?: TodoCreateInput | null | undefined;
  /** Delete currently connected Todo document */
  delete?: boolean | null | undefined;
  /** Disconnect currently connected Todo document */
  disconnect?: boolean | null | undefined;
  /** Update single Todo document */
  update?: TodoUpdateWithNestedWhereUniqueInput | null | undefined;
  /** Upsert single Todo document */
  upsert?: TodoUpsertWithNestedWhereUniqueInput | null | undefined;
};

export type TodoUpdateWithNestedWhereUniqueInput = {
  /** Document to update */
  data: TodoUpdateInput;
  /** Unique document search */
  where: TodoWhereUniqueInput;
};

export type TodoUpsertInput = {
  /** Create document if it didn't exist */
  create: TodoCreateInput;
  /** Update document if it exists */
  update: TodoUpdateInput;
};

export type TodoUpsertWithNestedWhereUniqueInput = {
  /** Upsert data */
  data: TodoUpsertInput;
  /** Unique document search */
  where: TodoWhereUniqueInput;
};

/** References Todo record uniquely */
export type TodoWhereUniqueInput = {
  id?: string | number | null | undefined;
};

export type WeekConnectInput = {
  /** Allow to specify document position in list of connected documents, will default to appending at end of list */
  position?: ConnectPositionInput | null | undefined;
  /** Document to connect */
  where: WeekWhereUniqueInput;
};

export type WeekCreateInput = {
  createdAt?: unknown;
  priorityTasks?: TaskCreateManyInlineInput | null | undefined;
  startDate: unknown;
  updatedAt?: unknown;
};

export type WeekCreateManyInlineInput = {
  /** Connect multiple existing Week documents */
  connect?: Array<WeekWhereUniqueInput> | null | undefined;
  /** Create and connect multiple existing Week documents */
  create?: Array<WeekCreateInput> | null | undefined;
};

export type WeekUpdateInput = {
  priorityTasks?: TaskUpdateManyInlineInput | null | undefined;
  startDate?: unknown;
};

export type WeekUpdateManyInlineInput = {
  /** Connect multiple existing Week documents */
  connect?: Array<WeekConnectInput> | null | undefined;
  /** Create and connect multiple Week documents */
  create?: Array<WeekCreateInput> | null | undefined;
  /** Delete multiple Week documents */
  delete?: Array<WeekWhereUniqueInput> | null | undefined;
  /** Disconnect multiple Week documents */
  disconnect?: Array<WeekWhereUniqueInput> | null | undefined;
  /** Override currently-connected documents with multiple existing Week documents */
  set?: Array<WeekWhereUniqueInput> | null | undefined;
  /** Update multiple Week documents */
  update?: Array<WeekUpdateWithNestedWhereUniqueInput> | null | undefined;
  /** Upsert multiple Week documents */
  upsert?: Array<WeekUpsertWithNestedWhereUniqueInput> | null | undefined;
};

export type WeekUpdateWithNestedWhereUniqueInput = {
  /** Document to update */
  data: WeekUpdateInput;
  /** Unique document search */
  where: WeekWhereUniqueInput;
};

export type WeekUpsertInput = {
  /** Create document if it didn't exist */
  create: WeekCreateInput;
  /** Update document if it exists */
  update: WeekUpdateInput;
};

export type WeekUpsertWithNestedWhereUniqueInput = {
  /** Upsert data */
  data: WeekUpsertInput;
  /** Unique document search */
  where: WeekWhereUniqueInput;
};

/** References Week record uniquely */
export type WeekWhereUniqueInput = {
  id?: string | number | null | undefined;
  startDate?: unknown;
};

export type CreateLifeGoalMutationVariables = Exact<{
  data: LifegoalCreateInput;
}>;


export type CreateLifeGoalMutation = { createLifegoal: { name: string, isActive: boolean, colour: ColoursEnum, id: string, projects: Array<{ id: string, title: string, rank: number | null }> } | null };

export type DeleteLifegoalMutationVariables = Exact<{
  id: string | number;
}>;


export type DeleteLifegoalMutation = { deleteLifegoal: { id: string } | null };

export type FullLifegoalFragment = { id: string, name: string, description: string | null, colour: ColoursEnum, isActive: boolean, projects: Array<{ title: string, id: string, rank: number | null }> };

export type GetLifegoalsQueryVariables = Exact<{
  userEmail: string;
}>;


export type GetLifegoalsQuery = { lifegoals: Array<{ id: string, colour: ColoursEnum, projects: Array<{ id: string }> }> };

export type UpdateLifeGoalMutationVariables = Exact<{
  id: string | number;
  description?: string | null | undefined;
  name: string;
}>;


export type UpdateLifeGoalMutation = { updateLifegoal: { description: string | null, id: string, name: string, colour: ColoursEnum } | null };

export type CreateProjectMutationVariables = Exact<{
  data: ProjectCreateInput;
}>;


export type CreateProjectMutation = { createProject: { title: string, id: string, rank: number | null, description: string | null, lifegoal: { id: string, colour: ColoursEnum } | null } | null };

export type DeleteProjectMutationVariables = Exact<{
  id: string | number;
}>;


export type DeleteProjectMutation = { deleteProject: { id: string } | null };

export type GetProjectsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetProjectsQuery = { projects: Array<{ id: string, title: string, description: string | null, rank: number | null, tasks: Array<{ id: string, isCompleted: boolean, completedOn: unknown, name: string | null, priority: PriorityEnum | null, points: number | null, deadline: unknown, shortNotes: string | null }>, lifegoal: { id: string, colour: ColoursEnum } | null }> };

export type UpdateProjectMutationVariables = Exact<{
  id: string | number;
  data: ProjectUpdateInput;
}>;


export type UpdateProjectMutation = { updateProject: { id: string, title: string, rank: number | null, description: string | null, tasks: Array<{ __typename: 'Task', id: string, name: string | null, isCompleted: boolean, completedOn: unknown, deadline: unknown, bonuses: Array<BonusEnum>, points: number | null, priority: PriorityEnum | null, daylistRank: number | null, shortNotes: string | null, project: { id: string, title: string, lifegoal: { id: string, colour: ColoursEnum } | null } | null }>, lifegoal: { __typename: 'Lifegoal', colour: ColoursEnum, id: string, name: string } | null } | null };

export type CreateTaskMutationVariables = Exact<{
  data: TaskCreateInput;
}>;


export type CreateTaskMutation = { createTask: { __typename: 'Task', id: string, name: string | null, isCompleted: boolean, completedOn: unknown, deadline: unknown, bonuses: Array<BonusEnum>, points: number | null, priority: PriorityEnum | null, daylistRank: number | null, shortNotes: string | null, project: { id: string, title: string, lifegoal: { id: string, colour: ColoursEnum } | null } | null } | null };

export type DayTaskFragment = { __typename: 'Task', id: string, name: string | null, isCompleted: boolean, completedOn: unknown, deadline: unknown, bonuses: Array<BonusEnum>, points: number | null, priority: PriorityEnum | null, daylistRank: number | null, shortNotes: string | null, project: { id: string, title: string, lifegoal: { id: string, colour: ColoursEnum } | null } | null };

export type DeleteTaskMutationVariables = Exact<{
  id: string | number;
}>;


export type DeleteTaskMutation = { deleted: { __typename: 'Task', id: string } | null };

export type GetDayTasksQueryVariables = Exact<{
  deadline: unknown;
  userEmail: string;
}>;


export type GetDayTasksQuery = { tasks: Array<{ __typename: 'Task', id: string, name: string | null, isCompleted: boolean, completedOn: unknown, deadline: unknown, bonuses: Array<BonusEnum>, points: number | null, priority: PriorityEnum | null, daylistRank: number | null, shortNotes: string | null, project: { id: string, title: string, lifegoal: { id: string, colour: ColoursEnum } | null } | null }> };

export type ToggleTaskCompletionMutationVariables = Exact<{
  id: string | number;
  completedOn: unknown;
  points: number;
  bonuses?: Array<BonusEnum> | BonusEnum | null | undefined;
}>;


export type ToggleTaskCompletionMutation = { updateTask: { __typename: 'Task', id: string, isCompleted: boolean, completedOn: unknown, points: number | null, bonuses: Array<BonusEnum> } | null };

export type UpdateTaskMutationVariables = Exact<{
  id: string | number;
  name: string;
  deadline: unknown;
  daylistRank?: number | null | undefined;
  projectId: string | number;
  shortNotes?: string | null | undefined;
  priority?: PriorityEnum | null | undefined;
}>;


export type UpdateTaskMutation = { updateTask: { __typename: 'Task', id: string, name: string | null, isCompleted: boolean, completedOn: unknown, deadline: unknown, bonuses: Array<BonusEnum>, points: number | null, priority: PriorityEnum | null, daylistRank: number | null, shortNotes: string | null, project: { id: string, title: string, lifegoal: { id: string, colour: ColoursEnum } | null } | null } | null };

export const FullLifegoalFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FullLifegoal"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Lifegoal"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"colour"}},{"kind":"Field","name":{"kind":"Name","value":"isActive"}},{"kind":"Field","name":{"kind":"Name","value":"projects"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"EnumValue","value":"rank_ASC"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"rank"}}]}}]}}]} as unknown as DocumentNode<FullLifegoalFragment, unknown>;
export const DayTaskFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DayTask"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Task"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"isCompleted"}},{"kind":"Field","name":{"kind":"Name","value":"completedOn"}},{"kind":"Field","name":{"kind":"Name","value":"deadline"}},{"kind":"Field","name":{"kind":"Name","value":"bonuses"}},{"kind":"Field","name":{"kind":"Name","value":"points"}},{"kind":"Field","name":{"kind":"Name","value":"priority"}},{"kind":"Field","name":{"kind":"Name","value":"daylistRank"}},{"kind":"Field","name":{"kind":"Name","value":"shortNotes"}},{"kind":"Field","name":{"kind":"Name","value":"project"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"lifegoal"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"colour"}}]}}]}}]}}]} as unknown as DocumentNode<DayTaskFragment, unknown>;
export const CreateLifeGoalDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateLifeGoal"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"LifegoalCreateInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createLifegoal"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"isActive"}},{"kind":"Field","name":{"kind":"Name","value":"colour"}},{"kind":"Field","name":{"kind":"Name","value":"projects"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"EnumValue","value":"rank_ASC"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"rank"}}]}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<CreateLifeGoalMutation, CreateLifeGoalMutationVariables>;
export const DeleteLifegoalDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteLifegoal"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteLifegoal"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<DeleteLifegoalMutation, DeleteLifegoalMutationVariables>;
export const GetLifegoalsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetLifegoals"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userEmail"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"lifegoals"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"googleUser"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userEmail"}}}]}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"colour"}},{"kind":"Field","name":{"kind":"Name","value":"projects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]}}]} as unknown as DocumentNode<GetLifegoalsQuery, GetLifegoalsQueryVariables>;
export const UpdateLifeGoalDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateLifeGoal"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"description"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateLifegoal"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"description"},"value":{"kind":"Variable","name":{"kind":"Name","value":"description"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"colour"}}]}}]}}]} as unknown as DocumentNode<UpdateLifeGoalMutation, UpdateLifeGoalMutationVariables>;
export const CreateProjectDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateProject"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ProjectCreateInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createProject"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"rank"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"lifegoal"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"colour"}}]}}]}}]}}]} as unknown as DocumentNode<CreateProjectMutation, CreateProjectMutationVariables>;
export const DeleteProjectDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteProject"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteProject"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<DeleteProjectMutation, DeleteProjectMutationVariables>;
export const GetProjectsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetProjects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"projects"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"30"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"rank"}},{"kind":"Field","name":{"kind":"Name","value":"tasks"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"20"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"isCompleted"}},{"kind":"Field","name":{"kind":"Name","value":"completedOn"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"priority"}},{"kind":"Field","name":{"kind":"Name","value":"points"}},{"kind":"Field","name":{"kind":"Name","value":"deadline"}},{"kind":"Field","name":{"kind":"Name","value":"shortNotes"}}]}},{"kind":"Field","name":{"kind":"Name","value":"lifegoal"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"colour"}}]}}]}}]}}]} as unknown as DocumentNode<GetProjectsQuery, GetProjectsQueryVariables>;
export const UpdateProjectDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateProject"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ProjectUpdateInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateProject"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"rank"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"tasks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"DayTask"}},{"kind":"Field","name":{"kind":"Name","value":"__typename"}}]}},{"kind":"Field","name":{"kind":"Name","value":"lifegoal"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"colour"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"__typename"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DayTask"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Task"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"isCompleted"}},{"kind":"Field","name":{"kind":"Name","value":"completedOn"}},{"kind":"Field","name":{"kind":"Name","value":"deadline"}},{"kind":"Field","name":{"kind":"Name","value":"bonuses"}},{"kind":"Field","name":{"kind":"Name","value":"points"}},{"kind":"Field","name":{"kind":"Name","value":"priority"}},{"kind":"Field","name":{"kind":"Name","value":"daylistRank"}},{"kind":"Field","name":{"kind":"Name","value":"shortNotes"}},{"kind":"Field","name":{"kind":"Name","value":"project"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"lifegoal"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"colour"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateProjectMutation, UpdateProjectMutationVariables>;
export const CreateTaskDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateTask"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"TaskCreateInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createTask"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"DayTask"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DayTask"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Task"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"isCompleted"}},{"kind":"Field","name":{"kind":"Name","value":"completedOn"}},{"kind":"Field","name":{"kind":"Name","value":"deadline"}},{"kind":"Field","name":{"kind":"Name","value":"bonuses"}},{"kind":"Field","name":{"kind":"Name","value":"points"}},{"kind":"Field","name":{"kind":"Name","value":"priority"}},{"kind":"Field","name":{"kind":"Name","value":"daylistRank"}},{"kind":"Field","name":{"kind":"Name","value":"shortNotes"}},{"kind":"Field","name":{"kind":"Name","value":"project"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"lifegoal"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"colour"}}]}}]}}]}}]} as unknown as DocumentNode<CreateTaskMutation, CreateTaskMutationVariables>;
export const DeleteTaskDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteTask"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"deleted"},"name":{"kind":"Name","value":"deleteTask"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"__typename"}}]}}]}}]} as unknown as DocumentNode<DeleteTaskMutation, DeleteTaskMutationVariables>;
export const GetDayTasksDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetDayTasks"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"deadline"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Date"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userEmail"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tasks"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"deadline"},"value":{"kind":"Variable","name":{"kind":"Name","value":"deadline"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"googleUser"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userEmail"}}}]}}]}},{"kind":"Argument","name":{"kind":"Name","value":"orderBy"},"value":{"kind":"EnumValue","value":"daylistRank_ASC"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"DayTask"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DayTask"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Task"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"isCompleted"}},{"kind":"Field","name":{"kind":"Name","value":"completedOn"}},{"kind":"Field","name":{"kind":"Name","value":"deadline"}},{"kind":"Field","name":{"kind":"Name","value":"bonuses"}},{"kind":"Field","name":{"kind":"Name","value":"points"}},{"kind":"Field","name":{"kind":"Name","value":"priority"}},{"kind":"Field","name":{"kind":"Name","value":"daylistRank"}},{"kind":"Field","name":{"kind":"Name","value":"shortNotes"}},{"kind":"Field","name":{"kind":"Name","value":"project"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"lifegoal"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"colour"}}]}}]}}]}}]} as unknown as DocumentNode<GetDayTasksQuery, GetDayTasksQueryVariables>;
export const ToggleTaskCompletionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ToggleTaskCompletion"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"completedOn"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Date"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"points"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"bonuses"}},"type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BonusEnum"}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateTask"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"completedOn"},"value":{"kind":"Variable","name":{"kind":"Name","value":"completedOn"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"points"},"value":{"kind":"Variable","name":{"kind":"Name","value":"points"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"bonuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"bonuses"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"isCompleted"}},{"kind":"Field","name":{"kind":"Name","value":"completedOn"}},{"kind":"Field","name":{"kind":"Name","value":"points"}},{"kind":"Field","name":{"kind":"Name","value":"bonuses"}}]}}]}}]} as unknown as DocumentNode<ToggleTaskCompletionMutation, ToggleTaskCompletionMutationVariables>;
export const UpdateTaskDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateTask"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"deadline"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Date"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"daylistRank"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"projectId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"shortNotes"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"priority"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"PriorityEnum"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateTask"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"deadline"},"value":{"kind":"Variable","name":{"kind":"Name","value":"deadline"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"daylistRank"},"value":{"kind":"Variable","name":{"kind":"Name","value":"daylistRank"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"project"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"connect"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"projectId"}}}]}}]}},{"kind":"ObjectField","name":{"kind":"Name","value":"shortNotes"},"value":{"kind":"Variable","name":{"kind":"Name","value":"shortNotes"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"priority"},"value":{"kind":"Variable","name":{"kind":"Name","value":"priority"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"DayTask"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DayTask"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Task"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"isCompleted"}},{"kind":"Field","name":{"kind":"Name","value":"completedOn"}},{"kind":"Field","name":{"kind":"Name","value":"deadline"}},{"kind":"Field","name":{"kind":"Name","value":"bonuses"}},{"kind":"Field","name":{"kind":"Name","value":"points"}},{"kind":"Field","name":{"kind":"Name","value":"priority"}},{"kind":"Field","name":{"kind":"Name","value":"daylistRank"}},{"kind":"Field","name":{"kind":"Name","value":"shortNotes"}},{"kind":"Field","name":{"kind":"Name","value":"project"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"lifegoal"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"colour"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateTaskMutation, UpdateTaskMutationVariables>;