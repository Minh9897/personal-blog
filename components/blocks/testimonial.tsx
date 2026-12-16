import React from "react";
import { PageBlocksTestimonial, PageBlocksTestimonialTestimonials } from "../../tina/__generated__/types";
import { Section } from "../layout/section";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Card, CardContent } from "../ui/card";
import { tinaField } from "tinacms/dist/react";

export const Testimonial = ({ data }: { data: PageBlocksTestimonial }) => {
  return (
    <Section background={data.background!}>
      <div className="text-center">
        <h2 className="font-pixel text-[clamp(1.5rem,3.5vw,2.4rem)] uppercase leading-[1.35] text-gold" data-tina-field={tinaField(data, 'title')}>{data.title}</h2>
        <p className="mt-5 text-[1.3rem] leading-snug text-cream/70" data-tina-field={tinaField(data, 'description')}>{data.description}</p>
      </div>
      <div className="mt-8 [column-width:300px] [column-gap:1.5rem] md:mt-12">
        {data.testimonials?.map((testimonial, index) => (
          <TestimonialCard key={index} testimonial={testimonial!} />
        ))}
      </div>
    </Section>
  );
};

const TestimonialCard = ({ testimonial }: { testimonial: PageBlocksTestimonialTestimonials }) => {
  return (
    <Card className="mb-6 break-inside-avoid">
      <CardContent className="grid grid-cols-[auto_1fr] gap-3 pt-6">
        <Avatar className="size-9" data-tina-field={tinaField(testimonial, 'avatar')}>
          {testimonial.avatar && (
            <AvatarImage alt={testimonial.author!} src={testimonial.avatar} loading="lazy" width="120" height="120" />
          )}
          <AvatarFallback>{testimonial.author!.split(" ").map((word) => word[0]).join("")}</AvatarFallback>
        </Avatar>

        <div>
          <h3 className="font-medium" data-tina-field={tinaField(testimonial, 'author')}>{testimonial.author}</h3>

          <span className="block font-pixel text-[9px] uppercase leading-[1.6] text-gold" data-tina-field={tinaField(testimonial, 'role')}>{testimonial.role}</span>

          <blockquote className="mt-3" data-tina-field={tinaField(testimonial, 'quote')}>
            <p className="text-[1.2rem] leading-snug text-cream/75">{testimonial.quote}</p>
          </blockquote>
        </div>
      </CardContent>
    </Card>
  );
};
