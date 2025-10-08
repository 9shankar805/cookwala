import { Card, CardContent } from "@/components/ui/card";

interface ProfessionalCardProps {
  professional: {
    id: string;
    name: string;
    speciality?: string;
    experience?: number;
    rating?: string;
    profileImageUrl?: string;
    description?: string;
  };
  "data-testid"?: string;
}

export default function ProfessionalCard({ 
  professional, 
  "data-testid": testId 
}: ProfessionalCardProps) {
  return (
    <div className="slider-container swiper-slide mt-3 mb-3" data-testid={testId}>
      <Card className="mb-3 card">
        <div className="rounded-circle text-center mt-3">
          <img
            alt={`${professional.name} - Professional`}
            loading="lazy"
            width="175"
            height="175"
            className="rounded-full max-h-full max-w-full"
            style={{ color: 'transparent' }}
            src={professional.profileImageUrl || "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=400"}
            data-testid={`img-professional-${professional.id}`}
          />
        </div>
        <CardContent className="card-body">
          <div className="card-title h5">
            <div className="row">
              <div className="text-center col">
                <h3 className="text-white text-nowrap font-bold text-2xl" data-testid={`text-professional-name-${professional.id}`}>
                  {professional.name}
                </h3>
              </div>
            </div>
            
            {professional.speciality && (
              <div className="row">
                <div className="text-center col">
                  <p className="text-white text-sm mb-2" data-testid={`text-professional-speciality-${professional.id}`}>
                    {professional.speciality}
                  </p>
                </div>
              </div>
            )}
            
            {professional.experience && (
              <div className="row">
                <div className="text-center text-white text-sm light-grey-color mb-2 col" data-testid={`text-professional-experience-${professional.id}`}>
                  {professional.experience} Years of Experience
                </div>
              </div>
            )}
            
            {professional.rating && (
              <div className="row">
                <div className="text-center text-nowrap col" data-testid={`rating-professional-${professional.id}`}>
                  <p className="d-inline font-weight-bolder px-3 py-1 rounded" style={{ backgroundColor: 'green', color: 'white', fontSize: '1rem' }}>
                    {professional.rating}
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
