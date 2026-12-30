import { aed, longDate, pct, type RentCase, type RentResult } from "./rent";

export type Language = "en" | "ar";

/** A polite message to the landlord, built from the checked numbers. Fixed wording, no AI. */
export function replyFor(rentCase: RentCase, result: RentResult, language: Language): string {
  return (language === "ar" ? arabic : english)(rentCase, result);
}

function english(rentCase: RentCase, { amount, notice }: RentResult): string {
  const { current, asked, contractEnd, toldOn, index } = rentCase;
  const parts = ["Hello,"];
  parts.push(
    `Thank you for your message about renewing my contract. The new rent you asked for is ${aed(asked)} a year. That is ${pct(amount.percent)} more than the ${aed(current)} I pay now.`
  );

  if (amount.verdict === "too-high") {
    const limit = `the most the rent can go up is ${pct(amount.cap!)}, to ${aed(amount.highestRent!)}.`;
    if (index.kind === "percent") {
      parts.push(`I checked the Dubai Land Department's rental index for my home. It shows that ${limit}`);
    } else if (index.kind === "average") {
      parts.push(
        `The Dubai Land Department's rental index gives an average of ${aed(index.value)} for similar homes. Under Decree No. 43 of 2013, ${limit}`
      );
    } else {
      parts.push(
        "Under Decree No. 43 of 2013, an increase at renewal can never be more than 20%. It can be lower, depending on the Dubai Land Department's rental index."
      );
    }
  }

  if (notice.verdict === "late") {
    const when =
      notice.days! >= 0
        ? `I heard about the change on ${longDate(toldOn)}, ${notice.days} days before.`
        : `I heard about the change on ${longDate(toldOn)}, after it ended.`;
    parts.push(
      `Dubai's tenancy law (Article 14 of Law No. 26 of 2007, as amended) asks for at least 90 days' notice of a change before the contract ends, unless we agreed something else. My contract end date is ${longDate(contractEnd)}. ${when}`
    );
  }

  if (notice.verdict === "late") {
    parts.push(`So I'd like to renew on the same terms, at ${aed(current)}.`);
  } else if (amount.verdict === "too-high" && index.kind !== "unknown") {
    parts.push(
      amount.cap === 0
        ? `So I'd like to renew at the current rent of ${aed(current)}.`
        : `Could we agree on a rent within that limit?`
    );
  } else if (amount.verdict === "allowed") {
    parts.push("I'd like to stay. Would you consider a smaller increase?");
  } else {
    parts.push("Could you send me the rental index result for my home, so we can both see what increase is allowed?");
  }

  parts.push("Thank you.");
  return parts.join("\n\n");
}

function arabic(rentCase: RentCase, { amount, notice }: RentResult): string {
  const { current, asked, contractEnd, toldOn, index } = rentCase;
  const money = (value: number) => `${Math.round(value).toLocaleString("en-US")} درهم`;
  const date = (value: string) => longDate(value, "ar-AE-u-nu-latn");
  const parts = ["مرحباً،"];
  parts.push(
    `شكراً على رسالتك بخصوص تجديد عقد الإيجار. الإيجار السنوي الجديد المطلوب هو ${money(asked)}، أي بزيادة ${pct(amount.percent)} عن الإيجار الحالي وهو ${money(current)}.`
  );

  if (amount.verdict === "too-high") {
    const limit = `الحد الأقصى للزيادة هو ${pct(amount.cap!)}، ليصبح الإيجار ${money(amount.highestRent!)}.`;
    if (index.kind === "percent") {
      parts.push(`راجعت مؤشر الإيجارات لدى دائرة الأراضي والأملاك في دبي، وبحسب النتيجة فإن ${limit}`);
    } else if (index.kind === "average") {
      parts.push(
        `بحسب مؤشر الإيجارات لدى دائرة الأراضي والأملاك في دبي، يبلغ متوسط إيجار المساكن المماثلة ${money(index.value)}. ووفقاً للمرسوم رقم (43) لسنة 2013، فإن ${limit}`
      );
    } else {
      parts.push(
        "وفقاً للمرسوم رقم (43) لسنة 2013، لا يمكن أن تتجاوز الزيادة عند التجديد نسبة 20%، وقد يكون الحد أقل من ذلك بحسب مؤشر الإيجارات لدى دائرة الأراضي والأملاك في دبي."
      );
    }
  }

  if (notice.verdict === "late") {
    const when =
      notice.days! >= 0
        ? `وصلني الإشعار بتاريخ ${date(toldOn)} (عدد الأيام قبل انتهاء العقد: ${notice.days}).`
        : `وصلني الإشعار بتاريخ ${date(toldOn)}، أي بعد انتهاء العقد.`;
    parts.push(
      `تشترط المادة (14) من القانون رقم (26) لسنة 2007 وتعديلاته الإخطار بأي تعديل قبل 90 يوماً على الأقل من انتهاء العقد، ما لم يتفق الطرفان على غير ذلك. تاريخ انتهاء عقدي هو ${date(contractEnd)}، وقد ${when}`
    );
  }

  if (notice.verdict === "late") {
    parts.push(`لذلك أرغب في تجديد العقد بالشروط نفسها وبالإيجار الحالي، وهو ${money(current)}.`);
  } else if (amount.verdict === "too-high" && index.kind !== "unknown") {
    parts.push(
      amount.cap === 0
        ? `لذلك أرغب في تجديد العقد بالإيجار الحالي، وهو ${money(current)}.`
        : "هل يمكننا الاتفاق على إيجار ضمن هذا الحد؟"
    );
  } else if (amount.verdict === "allowed") {
    parts.push("أرغب في الاستمرار في السكن. هل يمكن النظر في زيادة أقل؟");
  } else {
    parts.push("هل يمكنك إرسال نتيجة مؤشر الإيجارات الخاصة بمسكني، حتى نعرف معاً نسبة الزيادة المسموح بها؟");
  }

  parts.push("شكراً لك.");
  return parts.join("\n\n");
}
