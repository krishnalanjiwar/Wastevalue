-- Create waste_listings table to store byproduct listings
CREATE TABLE public.waste_listings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  industry_source TEXT,
  description TEXT,
  material_composition TEXT[],
  purity_grade TEXT,
  contamination_level TEXT,
  physical_form TEXT,
  quantity NUMERIC NOT NULL,
  unit TEXT NOT NULL DEFAULT 'kg',
  frequency TEXT,
  availability_date DATE,
  pickup_location TEXT,
  packaging_type TEXT,
  transport_preference TEXT,
  price NUMERIC,
  is_negotiable BOOLEAN DEFAULT false,
  min_order_quantity NUMERIC,
  preferred_buyer_industries TEXT[],
  match_score INTEGER DEFAULT 85,
  carbon_savings NUMERIC DEFAULT 0,
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'matched', 'in-transit', 'processed')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.waste_listings ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to read listings (public marketplace)
CREATE POLICY "Anyone can view waste listings"
  ON public.waste_listings FOR SELECT
  USING (true);

-- Create policy to allow anyone to insert listings (for now, until auth is added)
CREATE POLICY "Anyone can create waste listings"
  ON public.waste_listings FOR INSERT
  WITH CHECK (true);

-- Create policy to allow anyone to update their listings
CREATE POLICY "Anyone can update waste listings"
  ON public.waste_listings FOR UPDATE
  USING (true);

-- Create trigger for updating updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_waste_listings_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_waste_listings_updated_at
  BEFORE UPDATE ON public.waste_listings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_waste_listings_updated_at();

-- Enable realtime for waste_listings table
ALTER PUBLICATION supabase_realtime ADD TABLE public.waste_listings;