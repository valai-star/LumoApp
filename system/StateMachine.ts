// system/StateMachine.ts
// Claude's domain — State transitions

type LumoState =
  | 'IDLE'
  | 'LISTENING'
  | 'PROCESSING'
  | 'SUGGESTING'
  | 'WAITING_APPROVAL'
  | 'EXECUTING'
  | 'EMERGENCY'
  | 'HANDS_FREE'
  | 'SLEEPING';

type Transition = {
  from:    LumoState;
  to:      LumoState;
  trigger: string;
};

const TRANSITIONS: Transition[] = [
  { from: 'IDLE',             trigger: 'signal_received',    to: 'PROCESSING'       },
  { from: 'PROCESSING',       trigger: 'suggestion_ready',   to: 'SUGGESTING'       },
  { from: 'SUGGESTING',       trigger: 'shown_to_user',      to: 'WAITING_APPROVAL' },
  { from: 'WAITING_APPROVAL', trigger: 'user_approved',      to: 'EXECUTING'        },
  { from: 'WAITING_APPROVAL', trigger: 'user_denied',        to: 'IDLE'             },
  { from: 'EXECUTING',        trigger: 'execution_complete', to: 'IDLE'             },
  { from: 'IDLE',             trigger: 'emergency_detected', to: 'EMERGENCY'        },
  { from: 'IDLE',             trigger: 'speed_above_10mph',  to: 'HANDS_FREE'       },
  { from: 'HANDS_FREE',       trigger: 'parked_2min',        to: 'IDLE'             },
  { from: 'IDLE',             trigger: 'night_time',         to: 'SLEEPING'         },
  { from: 'SLEEPING',         trigger: 'morning_detected',   to: 'IDLE'             },
];

let currentState: LumoState = 'IDLE';

export const getCurrentState = (): LumoState =>
  currentState;

export const transition = (trigger: string): void => {
  const match = TRANSITIONS.find(
    t => t.from === currentState &&
         t.trigger === trigger
  );
  if (match) {
    console.log(
      `[StateMachine] ${currentState} → ${match.to}`
    );
    currentState = match.to;
  }
};