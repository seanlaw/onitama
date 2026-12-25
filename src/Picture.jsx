const PATHS = {
  student: "M20 6a6.5 6.5 0 0 1 4.6 11.1C28 20 29 25 30 31h2v4H8v-4h2c1-6 2-11 5.4-13.9A6.5 6.5 0 0 1 20 6z",
  master: "M20 1l13 9-1 2.5h-5.5a7 7 0 0 1-1.8 4.6C29 20 31 25 32 31h2.5v5h-29v-5H8c1-6 3-11 7.3-13.9a7 7 0 0 1-1.8-4.6H8L7 10z",
  temple: "M3 7c11 3 23 3 34 0l-1.5 5.5h-4V17H35v3.5h-3.5V35h-4V20.5h-15V35h-4V20.5H5V17h3.5v-4.5h-4zM12.5 13v4h5.5v-4zm9.5 0v4h5.5v-4z",
};

export default function Picture({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
