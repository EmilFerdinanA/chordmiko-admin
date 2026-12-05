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
import { FieldGroup } from "@/components/ui/field";
import { ArtistService } from "@/service/artist/artist.service";
import { PlusIcon } from "lucide-react";
import { useId, useState } from "react";
import { getColumns } from "./columns";
import { DataTable } from "./data-table";
import { useMutation, useQuery } from "@tanstack/react-query";
import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { queryClient } from "@/lib/tanstack-query/queryClient";
import { artistQuery } from "@/service/artist/artist.query";
import FormInput from "@/components/forms/form-input";

type FormValues = {
  name: string;
};

const Artist = () => {
  const [openDialog, setOpenDialog] = useState(false);

  const formId = useId();
  const methods = useForm<FormValues>({
    defaultValues: { name: "" },
  });

  const columns = getColumns({
    onDelete: (row) => deleteArtistMutation.mutate(row.id),
  });

  const { data } = useQuery(artistQuery.getAll());

  const createArtistMutation = useMutation({
    mutationFn: ArtistService.create,
    onSuccess: () => {
      methods.reset();
      setOpenDialog(false);
      queryClient.invalidateQueries({ queryKey: artistQuery.lists() });
    },
  });

  const deleteArtistMutation = useMutation({
    mutationFn: ArtistService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: artistQuery.lists() });
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    createArtistMutation.mutate(data);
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
          <FormProvider {...methods}>
            <form id={formId} onSubmit={methods.handleSubmit(onSubmit)}>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Create Artist</DialogTitle>
                  <DialogDescription>
                    Fill in the details for the new artist.
                  </DialogDescription>
                </DialogHeader>
                <FieldGroup>
                  <FormInput
                    form={formId}
                    name="name"
                    label="Original Key"
                    placeholder="Original key..."
                  />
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
                    form={formId}
                    className="cursor-pointer"
                    type="submit"
                  >
                    Create Artist
                  </Button>
                </DialogFooter>
              </DialogContent>
            </form>
          </FormProvider>
        </Dialog>
      </div>

      <div className="px-4 lg:px-6">
        <DataTable columns={columns} data={data?.data || []} />
      </div>
    </>
  );
};

export default Artist;
