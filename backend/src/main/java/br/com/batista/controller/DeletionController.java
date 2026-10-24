package br.com.batista.controller;

import br.com.batista.dto.api.response.ResponseDto;
import br.com.batista.service.DeletionService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/{resource:brand|model|dealership|car|ad|order}")
public class DeletionController {

    private final DeletionService deletionService;

    @Operation(summary = "Permanently deletes a record, its dependent records and order history after explicit confirmation")
    @DeleteMapping("/delete-with-history")
    public ResponseEntity<ResponseDto> deleteWithHistory(@PathVariable String resource, @RequestParam Long id,
            @RequestParam(defaultValue = "false") boolean confirmed) {
        deletionService.deleteWithHistory(resource, id, confirmed);
        return ResponseEntity.ok(new ResponseDto(HttpStatus.OK.value(), HttpStatus.OK.getReasonPhrase()));
    }
}