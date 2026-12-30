import { PackageCheck, RefreshCcw, LockKeyhole, Headset } from "lucide-react";

const benefits = [
  {
    icon: PackageCheck,
    title: "Complimentary Shipping",
    description: "On all orders over ₹2,499",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    description: "14-day hassle-free exchanges",
  },
  {
    icon: LockKeyhole,
    title: "Secure Payments",
    description: "Encrypted and protected checkout",
  },
  {
    icon: Headset,
    title: "Personal Shopping",
    description: "Dedicated style advice for you",
  },
];

const FooterBenefits = () => {
  return (
    <section className="bg-[#eae7e0] border-y border-[#dcd6c9] py-12">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {benefits.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="flex items-start gap-4">
              <div className="p-2.5 rounded-full bg-[#f5f2eb] text-[#292824] shrink-0">
                <Icon size={20} strokeWidth={1.35} />
              </div>

              <div>
                <h3 className="font-sans text-xs font-medium tracking-wide text-[#292824]">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#77736d] mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FooterBenefits;
