import { type Ref, ref, type UnwrapRef, watch } from "vue";

export default function useLast<T>(value: Ref<UnwrapRef<T>>) {
  const last = ref(value.value);
  let old = ref(value.value);

  watch(
    () => value.value,
    () => {
      last.value = old.value;
      old.value = value.value;
    },
  );

  return last;
}
