import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArtistService } from "@/service/artist/artist.service";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { columns } from "./columns";
import { DataTable } from "./data-table";
import { useQuery } from "@tanstack/react-query";

const Artist = () => {
  const [openDialog, setOpenDialog] = useState(false);

  const [artistData, setArtistData] = useState({
    name: "",
  });

  const { data } = useQuery({
    queryKey: ["artistData"],
    queryFn: ArtistService.getAll,
  });

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setArtistData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleCreateArtist = async (event: any) => {
    event.preventDefault();
    try {
      await ArtistService.create(artistData);
      setOpenDialog(false);
    } catch (error) {
      console.error("Error creating artist:", error);
    }
  };

  return (
    <>
      <div>
        <div className="flex items-center justify-end px-4 lg:px-6">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setOpenDialog(true)}
            >
              <PlusIcon />
              <span className="hidden lg:inline">Create Artist</span>
            </Button>
          </div>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <form onSubmit={handleCreateArtist}>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Create Artist</DialogTitle>
                <DialogDescription>
                  Fill in the details for the new artist.
                </DialogDescription>
              </DialogHeader>
              <FieldGroup>
                <Field>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Artist name"
                    value={artistData.name}
                    onChange={handleInputChange}
                  />
                </Field>
              </FieldGroup>
              <DialogFooter>
                <DialogClose
                  render={
                    <Button className="cursor-pointer" variant="outline">
                      Cancel
                    </Button>
                  }
                />
                <Button
                  onClick={handleCreateArtist}
                  className="cursor-pointer"
                  type="submit"
                >
                  Create Artist
                </Button>
              </DialogFooter>
            </DialogContent>
          </form>
        </Dialog>
      </div>

      <div className="px-4 lg:px-6">
        <DataTable columns={columns} data={data || []} />
      </div>
    </>
  );
};

export default Artist;
