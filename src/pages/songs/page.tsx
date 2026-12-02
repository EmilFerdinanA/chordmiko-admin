import { DataTable } from "@/components/data-table";
import data from "./data.json";
import { useEffect, useState } from "react";
import { SongsService } from "@/service/songs/songs.service";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { PlusIcon } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const Songs = () => {
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    const fetchSongs = async () => {
      const res = await SongsService.getAllSongs();
      console.log(res, "ini response");
    };

    fetchSongs();
  }, []);

  return (
    <>
      <div className="px-4 lg:px-6">
        <div className="flex items-center justify-end px-4 lg:px-6">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setOpenDialog(true)}
            >
              <PlusIcon />
              <span className="hidden lg:inline">Create Song</span>
            </Button>
          </div>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <form>
            <DialogContent className="sm:max-w-7xl">
              <DialogHeader>
                <DialogTitle>Create Song</DialogTitle>
                <DialogDescription>
                  Fill in the details for the new song.
                </DialogDescription>
              </DialogHeader>
              <FieldGroup className="grid grid-cols-4 gap-4">
                <Field>
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" name="title" placeholder="Song title" />
                </Field>
                <Field>
                  <Label htmlFor="artist">Artist</Label>
                  <Input id="artist" name="artist" placeholder="Artist name" />
                </Field>
                <Field>
                  <Label htmlFor="slug">Slug</Label>
                  <Input id="slug" name="slug" placeholder="Song slug" />
                </Field>
                <Field>
                  <Label htmlFor="original-key">Original Key</Label>
                  <Input
                    id="original-key"
                    name="original-key"
                    placeholder="Original key"
                  />
                </Field>
                <Field className="col-span-4">
                  <Label htmlFor="song">Song</Label>
                  <Textarea
                    id="song"
                    name="content"
                    placeholder="Song content"
                    className="min-h-32"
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
                <Button className="cursor-pointer" type="submit">
                  Create Song
                </Button>
              </DialogFooter>
            </DialogContent>
          </form>
        </Dialog>
      </div>
      <div className="px-4 lg:px-6">
        <DataTable data={data} />
      </div>
    </>
  );
};

export default Songs;
