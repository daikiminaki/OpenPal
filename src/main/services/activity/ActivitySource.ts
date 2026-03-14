let manualActive = false;

export const activitySource = {
  setManualActive(active: boolean) {
    manualActive = active;
  },
  isTerminalLikeActive() {
    return manualActive;
  }
};
