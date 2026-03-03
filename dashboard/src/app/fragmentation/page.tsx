import FragmentationTimelineClient from "./timeline-client";

export default function FragmentationPage() {
  return (
    <div className="max-w-4xl">
      <p className="text-xs font-medium text-orange-600 uppercase tracking-widest mb-3">
        New Finding
      </p>
      <h1 className="text-3xl font-bold text-gray-900 mb-3">
        The Cost of Tool Fragmentation
      </h1>
      <p className="text-gray-600 mb-8 text-lg">
        How context switching across 7+ tools costs researchers 1.5 FTE per week
        — and why it&apos;s invisible without this view.
      </p>

      <FragmentationTimelineClient />
    </div>
  );
}
