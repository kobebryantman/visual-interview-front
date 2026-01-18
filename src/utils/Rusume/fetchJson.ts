import { onMounted, onUnmounted } from "vue";
export const resumeIndexFileUrl = "/resume/index.json";
export const fetchResumeDataFileUrl = (tag: any) => `/resume/data-${tag}.json`;
export const fetchResumeDataFileTag = (file: string) => file.match(/^data-(.+)\.json$/)?.[1];
export const useHotResumeUpdate = (callback: () => Promise<void>) => {
  onMounted(async () => {
    await callback();
    import.meta.hot?.on(eventName, callback);
  });

  onUnmounted(() => {
    import.meta.hot?.off(eventName, callback);
  });
};
const eventName = "resume-update";