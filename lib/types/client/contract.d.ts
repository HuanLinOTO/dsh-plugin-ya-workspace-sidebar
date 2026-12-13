/** Slot contracts and injected Host actions for ya-workspace-sidebar. */
import type { HostObservable, PropsLocale, PropsRenderSlots, PropsRuntime, SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots';
import type { SessionSearchResultItem } from '@deepseek-ai/dsh-api-session-controller/client';
import type { WorkspaceId, WorkspaceSnapshot, WorkspaceView } from '@deepseek-ai/dsh-api-workspace-controller/client';
import type { SessionId } from '@deepseek-ai/dsh-session/types';
import type { YaWorkspaceKey } from './locales.ts';
/** Directory-picker conversation owned by each trigger surface. */
export interface DirectoryFlowOwnerProps {
    open: boolean;
    busy: boolean;
    onPicked: (path: string) => void;
    onCancel: () => void;
    onError: (message: string) => void;
}
declare module '@deepseek-ai/dsh-client-ui-slots' {
    /** The official ui-workspace provider is disabled by this bundle's patch,
     * so this plugin owns the global workspaces selector hook (bound from the
     * Workspace Controller snapshot this apply installs via slots.provideRoot). */
    interface GlobalStandardProps {
        useWorkspaces: SnapshotSelectorHook<WorkspaceSnapshot>;
    }
    interface SlotMap {
        'sidebar.workspaces.directoryFlow': {
            kind: 'single';
            scope: 'root';
            owner: DirectoryFlowOwnerProps;
        };
        'conversation.hero.workspace.directoryFlow': {
            kind: 'single';
            scope: 'root';
            owner: DirectoryFlowOwnerProps;
        };
        'workspace.picker.directoryFlow': {
            kind: 'single';
            scope: 'root';
            owner: DirectoryFlowOwnerProps;
        };
    }
    interface LocaleNamespaceMap {
        'ya-workspace-sidebar': YaWorkspaceKey;
    }
}
/** Shared directory-flow occupancy source. */
export interface DirectoryInjected {
    hooks: {
        directoryFlow: HostObservable<boolean>;
    };
}
/** Host-probed jsonl storage layout of one session (null = absent/unavailable). */
export interface SessionPaths {
    /** Session storage directory, or null on sqlite-backed/unflushed deployments. */
    dir: string | null;
    /** Highest-generation log file inside the directory, or null when none exists. */
    log: string | null;
}
/** Browser-private Host operations. */
export type SidebarInjected = DirectoryInjected & {
    startSession: (workspaceId?: WorkspaceId) => void;
    open: (sessionId: SessionId) => void;
    searchSessions: (query: string, signal: AbortSignal) => Promise<{
        items: readonly SessionSearchResultItem[];
        hasMore: boolean;
    }>;
    searchResultLimit: number;
    renameSession: (sessionId: SessionId, title: string) => Promise<void>;
    forkSession: (sessionId: SessionId) => void;
    renameWorkspace: (workspaceId: WorkspaceId, title: string) => Promise<void>;
    deleteWorkspace: (workspaceId: WorkspaceId) => Promise<void>;
    archiveSession: (sessionId: SessionId) => Promise<void>;
    insertSessionBefore: (workspaceId: WorkspaceId, sessionId: SessionId, beforeSessionId?: SessionId) => Promise<void>;
    createWorkspace: (input: {
        path: string;
    }) => Promise<WorkspaceView>;
    resolveSessionPaths: (input: {
        sessionId: SessionId;
        cwd?: string;
    }) => Promise<SessionPaths>;
    /** Pull one session's projection block (title included) without opening it. */
    refreshSessionProjections: (sessionId: SessionId) => Promise<void>;
    revealInExplorer: (cwd: string) => Promise<void>;
    /** Clear the New Session failure notice after the browser showed it. */
    dismissStartFailure: () => void;
    /** Current main-view Session (dsh 0.1.7-rc.1: owned by the uiWorkspace service). */
    hooks: {
        currentSession: HostObservable<SessionId | undefined>;
        /** Message of the last refused New Session request (undefined = none). */
        startFailure: HostObservable<string | undefined>;
    };
};
/** Full sidebar component props. */
export type SidebarProps = PropsRuntime<'sidebar.workspaces'> & PropsRenderSlots<'sidebar.workspaces.directoryFlow'> & Omit<SidebarInjected, 'hooks'> & {
    useDirectoryFlow: SnapshotSelectorHook<boolean>;
} & {
    useCurrentSession: SnapshotSelectorHook<SessionId | undefined>;
} & {
    useStartFailure: SnapshotSelectorHook<string | undefined>;
} & PropsLocale<'ya-workspace-sidebar'>;
/** Conversation hero picker operations. */
export type PickerInjected = DirectoryInjected & {
    createWorkspace: (input: {
        path: string;
    }) => Promise<WorkspaceView>;
};
/** Full conversation hero picker props. */
export type PickerProps = PropsRuntime<'conversation.hero.workspace'> & PropsRenderSlots<'conversation.hero.workspace.directoryFlow'> & Omit<PickerInjected, 'hooks'> & {
    useDirectoryFlow: SnapshotSelectorHook<boolean>;
} & PropsLocale<'ya-workspace-sidebar'>;
